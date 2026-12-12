(() => {
  "use strict";
  const data = window.dashboardData;
  const $ = (selector) => document.querySelector(selector);
  const money = (value) => "$" + Number(value).toLocaleString("en-US", {minimumFractionDigits:2, maximumFractionDigits:2});
  const toast = (message) => {
    const el = $("#toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove("show"), 2600);
  };
  const safeImage = (img) => {
    img.addEventListener("error", () => {
      img.style.visibility = "hidden";
      const fallback = document.createElement("span");
      fallback.className = "image-fallback";
      fallback.textContent = (img.alt || "N").slice(0,1).toUpperCase();
      img.replaceWith(fallback);
    }, {once:true});
  };

  function renderStats() {
    $("#totalRevenue").textContent = "$" + data.stats.revenue.toLocaleString("en-US");
    $("#totalOrders").textContent = data.stats.orders.toLocaleString("en-US");
    $("#totalCustomers").textContent = data.stats.customers.toLocaleString("en-US");
    $("#conversionRate").textContent = data.stats.conversion + "%";
    $("#chartRevenue").textContent = "$" + data.stats.revenue.toLocaleString("en-US", {minimumFractionDigits:2});
  }

  function renderOrders() {
    $("#ordersTable").innerHTML = data.orders.map(order => `
      <tr>
        <td class="order-id">${order.id}</td>
        <td><div class="customer-cell"><img src="${order.avatar}" alt="${order.name}">${order.name}</div></td>
        <td>${order.date}</td><td><strong>${money(order.amount)}</strong></td>
        <td><span class="status ${order.status.toLowerCase()}">${order.status}</span></td>
      </tr>`).join("");
    document.querySelectorAll(".customer-cell img").forEach(safeImage);
  }

  function renderProducts() {
    $("#topProducts").innerHTML = data.products.map(product => `
      <div class="product-item">
        <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-info"><strong>${product.name}</strong><small>${product.category}</small></div>
        <span class="product-price">${product.price}</span>
      </div>`).join("");
    document.querySelectorAll(".product-image").forEach(safeImage);
  }

  function renderCustomers() {
    $("#customerList").innerHTML = data.customers.map(customer => `
      <div class="customer-item"><img src="${customer.avatar}" alt="${customer.name}" loading="lazy">
      <div><strong>${customer.name}</strong><small>${customer.email}</small></div></div>`).join("");
    document.querySelectorAll(".customer-item img").forEach(safeImage);
  }

  function renderActivity() {
    $("#activityList").innerHTML = data.activities.map(item => `
      <div class="activity-item"><span class="activity-icon">${item.icon}</span>
      <div class="activity-copy">${item.text}<small>${item.time}</small></div></div>`).join("");
  }

  let revenueChart, categoryChart;
  function renderCharts(period = "30") {
    const fallback = $("#chartFallback");
    if (typeof Chart === "undefined") {
      fallback.style.display = "flex";
      drawFallbackChart(period);
      return;
    }
    fallback.style.display = "none";
    const chartData = data.revenue[period];
    const ctx = $("#revenueChart").getContext("2d");
    if (revenueChart) revenueChart.destroy();
    const gradient = ctx.createLinearGradient(0, 0, 0, 220);
    gradient.addColorStop(0, "rgba(113,97,232,.22)");
    gradient.addColorStop(1, "rgba(113,97,232,0)");
    revenueChart = new Chart(ctx, {
      type:"line",
      data:{labels:chartData.labels,datasets:[{data:chartData.values,borderColor:"#7667e9",backgroundColor:gradient,fill:true,tension:.42,borderWidth:2.5,pointRadius:0,pointHoverRadius:5,pointHoverBackgroundColor:"#7667e9"}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{backgroundColor:"#282743",padding:10,displayColors:false,callbacks:{label:(c)=>"$"+c.parsed.y.toLocaleString()}}},scales:{x:{grid:{display:false},border:{display:false},ticks:{color:"#a5a8b7",font:{size:9},maxRotation:0}},y:{grid:{color:"#f0f1f6",drawBorder:false},border:{display:false},ticks:{color:"#a5a8b7",font:{size:9},callback:(v)=>"$"+(v/1000).toFixed(0)+"k",maxTicksLimit:5}}}}
    });
    const catCtx = $("#categoryChart").getContext("2d");
    if (categoryChart) categoryChart.destroy();
    categoryChart = new Chart(catCtx, {
      type:"doughnut",
      data:{labels:data.categories.map(c=>c.name),datasets:[{data:data.categories.map(c=>c.value),backgroundColor:data.categories.map(c=>c.color),borderWidth:0,hoverOffset:4}]},
      options:{responsive:true,maintainAspectRatio:false,cutout:"76%",plugins:{legend:{display:false},tooltip:{backgroundColor:"#282743",padding:9,callbacks:{label:(c)=>`${c.label}: ${c.parsed}%`}}}}
    });
    $("#categoryLegend").innerHTML = data.categories.map(c=>`<div class="legend-item"><span class="legend-dot" style="background:${c.color}"></span>${c.name}<strong>${c.value}%</strong></div>`).join("");
  }

  function drawFallbackChart(period) {
    const chartData = data.revenue[period];
    const canvas = $("#revenueChart");
    const ctx = canvas.getContext("2d");
    const width = canvas.clientWidth || 500, height = canvas.clientHeight || 180;
    canvas.width = width * devicePixelRatio; canvas.height = height * devicePixelRatio;
    ctx.scale(devicePixelRatio, devicePixelRatio);
    ctx.clearRect(0,0,width,height);
    const max = Math.max(...chartData.values) * 1.15, min = 0;
    const pad = {l:35,r:10,t:10,b:25};
    ctx.strokeStyle="#eff0f5"; ctx.fillStyle="#a5a8b7"; ctx.font="10px DM Sans";
    for(let i=0;i<4;i++){const y=pad.t+(height-pad.t-pad.b)*i/3;ctx.beginPath();ctx.moveTo(pad.l,y);ctx.lineTo(width-pad.r,y);ctx.stroke();ctx.fillText("$"+Math.round((max-(max-min)*i/3)/1000)+"k",0,y+3);}
    const points=chartData.values.map((v,i)=>({x:pad.l+(width-pad.l-pad.r)*i/(chartData.values.length-1),y:pad.t+(height-pad.t-pad.b)*(1-v/max)}));
    ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.strokeStyle="#7667e9";ctx.lineWidth=2.5;ctx.stroke();
    ctx.lineTo(points[points.length-1].x,height-pad.b);ctx.lineTo(points[0].x,height-pad.b);ctx.closePath();ctx.fillStyle="rgba(113,97,232,.12)";ctx.fill();
    chartData.labels.forEach((label,i)=>{ctx.fillStyle="#a5a8b7";ctx.fillText(label,points[i].x-12,height-5);});
    $("#categoryLegend").innerHTML=data.categories.map(c=>`<div class="legend-item"><span class="legend-dot" style="background:${c.color}"></span>${c.name}<strong>${c.value}%</strong></div>`).join("");
    // CSS conic-gradient provides a chart fallback when Chart.js is blocked.
    $("#categoryChart").style.display="none";
    $("#categoryChart").parentElement.style.background=`conic-gradient(${data.categories.map((c,i)=>`${c.color} ${data.categories.slice(0,i).reduce((s,x)=>s+x.value,0)}% ${data.categories.slice(0,i+1).reduce((s,x)=>s+x.value,0)}%`).join(",")})`;
    $("#categoryChart").parentElement.style.borderRadius="50%";
    $("#categoryChart").parentElement.style.width="155px";
    $("#categoryChart").parentElement.style.height="155px";
    $("#categoryChart").parentElement.style.margin="12px auto";
    $("#categoryChart").parentElement.style.position="relative";
    $("#categoryChart").parentElement.style.boxShadow="inset 0 0 0 34px white";
    $(".donut-center").style.display="none";
  }

  function exportCSV() {
    const rows = [["Order ID","Customer","Date","Amount","Status"], ...data.orders.map(o=>[o.id,o.name,o.date,o.amount,o.status])];
    const csv = rows.map(row=>row.map(value=>`"${String(value).replace(/"/g,'""')}"`).join(",")).join("\n");
    const blob = new Blob([csv],{type:"text/csv;charset=utf-8;"});
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a"); link.href=url; link.download="nexus-orders-report.csv"; link.click();
    URL.revokeObjectURL(url);
    toast("Your CSV report has been exported.");
  }

  function showModal(title, description) {
    $("#modalTitle").textContent=title; $("#modalDescription").textContent=description; $("#modalBackdrop").hidden=false;
  }
  function closeModal(){ $("#modalBackdrop").hidden=true; }

  $("#periodSelect").addEventListener("change", e => {
    renderCharts(e.target.value);
    const total = data.revenue[e.target.value].values.reduce((a,b)=>a+b,0);
    $("#chartRevenue").textContent="$"+total.toLocaleString("en-US",{minimumFractionDigits:2});
  });
  $("#exportBtn").addEventListener("click",exportCSV);
  $("#newOrderBtn").addEventListener("click",()=>showModal("Create a new order","This is a frontend portfolio demo using sample data. Connect an API or backend to create and save real orders."));
  $("#upgradeBtn").addEventListener("click",()=>showModal("Nexus Pro","This is a demo interface. Add your own subscription or pricing flow here."));
  $("#notificationBtn").addEventListener("click",()=>toast("You're all caught up!"));
  $("#modalClose").addEventListener("click",closeModal);
  $("#modalOk").addEventListener("click",closeModal);
  $("#modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal();});
  document.querySelectorAll("[data-toast]").forEach(link=>link.addEventListener("click",e=>{e.preventDefault();toast(link.dataset.toast);}));
  $("#menuToggle").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
  document.querySelectorAll(".nav-link[href^='#']").forEach(link=>link.addEventListener("click",()=>{$("#sidebar").classList.remove("open");document.querySelectorAll(".nav-link").forEach(a=>a.classList.remove("active"));link.classList.add("active");}));
  $("#globalSearch").addEventListener("keydown",e=>{if(e.key==="Enter"){const q=e.target.value.trim().toLowerCase();if(!q)return;const match=data.orders.find(o=>o.name.toLowerCase().includes(q)||o.id.toLowerCase().includes(q))||data.products.find(p=>p.name.toLowerCase().includes(q));toast(match?"Found a matching item in your dashboard.":"No matching demo records found.");}});
  $("#viewOrders").addEventListener("click",()=>toast("Showing the latest five demo orders."));
  window.addEventListener("resize",()=>{if(typeof Chart==="undefined" && $("#periodSelect"))drawFallbackChart($("#periodSelect").value);});

  renderStats(); renderOrders(); renderProducts(); renderCustomers(); renderActivity(); renderCharts("30");
})();