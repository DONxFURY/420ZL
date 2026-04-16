const c=window.SITE_CONFIG;
serverName.textContent=c.branding.serverName;
tagline.textContent=c.branding.tagline;
discordWidget.src=c.community.discordWidget;
[['IP + Port',c.server.ip],['Region',c.server.region],['Slots',c.server.slots],['Uptime',c.server.uptime]]
.forEach(([k,v])=>statsGrid.innerHTML+=`<div class='stat'><strong>${k}</strong><div style='margin-top:8px;font-size:18px;font-weight:700'>${v}</div></div>`);
[['Status',c.server.status],['Wipe',c.server.wipe],['Restart','Every 4 Hours']]
.forEach(([k,v])=>statusGrid.innerHTML+=`<div class='item'><strong>${k}</strong><div style='margin-top:8px'>${v}</div></div>`);
c.mods.forEach(m=>modGrid.innerHTML+=`<div class='item'>${m}</div>`);
c.rules.forEach((r,i)=>rulesGrid.innerHTML+=`<div class='item'>${i+1}. ${r}</div>`);
copyBtn.onclick=async()=>{await navigator.clipboard.writeText(c.server.ip);alert('Copied: '+c.server.ip)};