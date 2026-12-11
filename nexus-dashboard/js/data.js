/* Demo data for the NEXUS dashboard. Replace these arrays with API data later. */
window.dashboardData = {
  stats: { revenue: 48294, orders: 1284, customers: 846, conversion: 3.6 },
  revenue: {
    "7":  { labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"], values:[4200,5100,4700,6800,5900,7600,8200] },
    "30": { labels:["Nov 11","Nov 14","Nov 17","Nov 20","Nov 23","Nov 26","Nov 29","Dec 2","Dec 5","Dec 8"], values:[2200,3900,3300,5100,4200,6100,5400,7600,6900,8800] },
    "90": { labels:["Sep 15","Sep 25","Oct 5","Oct 15","Oct 25","Nov 4","Nov 14","Nov 24","Dec 4"], values:[12000,14500,13200,18100,16600,20400,19500,23800,27100] }
  },
  categories: [
    { name:"Electronics", value:42, color:"#7667e9" },
    { name:"Fashion", value:28, color:"#f0a66a" },
    { name:"Accessories", value:18, color:"#5ba9df" },
    { name:"Others", value:12, color:"#a9a5bc" }
  ],
  orders: [
    {id:"#NX-1058",name:"Olivia Rhye",avatar:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=faces",date:"Dec 10, 2026",amount:249.00,status:"Delivered"},
    {id:"#NX-1057",name:"Phoenix Baker",avatar:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=faces",date:"Dec 10, 2026",amount:129.50,status:"Pending"},
    {id:"#NX-1056",name:"Lana Steiner",avatar:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=faces",date:"Dec 09, 2026",amount:389.00,status:"Delivered"},
    {id:"#NX-1055",name:"Demi Wilkinson",avatar:"https://images.unsplash.com/photo-1508214851196-5631ab2a2f5e?w=80&h=80&fit=crop&crop=faces",date:"Dec 09, 2026",amount:89.00,status:"Cancelled"},
    {id:"#NX-1054",name:"Candice Wu",avatar:"https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=80&h=80&fit=crop&crop=faces",date:"Dec 08, 2026",amount:560.00,status:"Delivered"}
  ],
  products: [
    {name:"Studio Wireless Headphones",category:"Electronics · 142 sold",price: "$249.00",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=160&h=160&fit=crop"},
    {name:"Air Flex Running Sneakers",category:"Fashion · 98 sold",price:"$129.00",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=160&h=160&fit=crop"},
    {name:"Everyday Travel Backpack",category:"Accessories · 76 sold",price:"$89.00",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=160&h=160&fit=crop"},
    {name:"Minimalist Classic Watch",category:"Accessories · 64 sold",price:"$179.00",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=160&h=160&fit=crop"}
  ],
  customers: [
    {name:"Olivia Rhye",email:"olivia@example.com",avatar:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=faces"},
    {name:"Phoenix Baker",email:"phoenix@example.com",avatar:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=faces"},
    {name:"Lana Steiner",email:"lana@example.com",avatar:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=faces"},
    {name:"Demi Wilkinson",email:"demi@example.com",avatar:"https://images.unsplash.com/photo-1508214851196-5631ab2a2f5e?w=80&h=80&fit=crop&crop=faces"}
  ],
  activities: [
    {icon:"＋",text:"<strong>Olivia Rhye</strong> placed a new order <strong>#NX-1058</strong>",time:"2 minutes ago"},
    {icon:"✓",text:"Payment for <strong>#NX-1056</strong> was successful",time:"18 minutes ago"},
    {icon:"♙",text:"<strong>Phoenix Baker</strong> joined your store",time:"1 hour ago"},
    {icon:"◇",text:"<strong>Studio Headphones</strong> stock is running low",time:"3 hours ago"}
  ]
};