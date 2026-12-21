const ARROW_SVG = '<svg viewBox="0 0 16 16"><path d="M6 4l4 4-4 4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ═══ TREE DATA ═══ */

const TREE = {
  id: "root",
  header: { title: "Home Lab", sub: "Click a component to see what's inside." },
  children: [
    {
      id: "networking", type: "network",
      title: "Network Layer",
      sub: "TP-Link Omada stack with three-VLAN segmentation",
      hint: "4 devices",
      children: [
        { id: "isp", type: "network", title: "TELUS Household Router", ip: "192.168.1.254",
          sub: "ISP gateway — upstream internet connection",
          specs: [["Type", "ISP-provided router"], ["Role", "Household internet and upstream link"], ["Homelab", "The ER605 sits behind this in a double-NAT configuration, isolating the lab network"]] },
        { id: "er605", type: "network", title: "TP-Link Omada ER605 V2", ip: "192.168.10.254",
          sub: "Homelab router — VLAN routing, DHCP, firewall",
          specs: [["VLANs", "10 (management), 11 (HP services), 12 (ThinkPad services)"], ["Mode", "Standalone"], ["Role", "Dedicated homelab routing, fully isolated from the household network"]] },
        { id: "switch", type: "network", title: "TP-Link TL-SG108E V6.0", ip: "192.168.10.3",
          sub: "Managed 8-port Gigabit switch with VLAN tagging",
          specs: [["Features", "802.1Q VLAN tagging, port-based VLAN, QoS"], ["Connects", "HP EliteDesk, ThinkPad, EAP650, desktop"]] },
        { id: "ap", type: "network", title: "TP-Link Omada EAP650", ip: "192.168.10.102",
          sub: "Wi-Fi 6 (802.11ax) wireless access point",
          specs: [["Standard", "Wi-Fi 6"], ["Controller", "Managed by Omada Software Controller on CT107"]] }
      ]
    },

    {
      id: "hp", type: "server",
      title: "HP EliteDesk 800 G3",
      sub: "Primary Proxmox node — Intel i5-7500T, 8 GB RAM",
      ip: "192.168.10.1",
      hint: "5 containers, 1 VM",
      children: [
        { id: "ct100", type: "container", title: "CT100 · Docker Infrastructure", ip: "192.168.11.100",
          sub: "Core services — reverse proxy, monitoring, automation, 3D printing",
          hint: "10 services",
          children: [
            { id: "s-homepage", type: "service", title: "Homepage", sub: "Central homelab dashboard — single-pane overview of all services and status" },
            { id: "s-portainer", type: "service", title: "Portainer CE", sub: "Docker container management UI — manages containers across both nodes",
              specs: [["Port", "9443"]] },
            { id: "s-npm", type: "service", title: "Nginx Proxy Manager", sub: "Reverse proxy for internal service routing",
              specs: [["Ports", "80, 443, 81 (admin)"], ["Role", "All *.homelab hostnames route through here to the correct container"]] },
            { id: "s-cloudflared", type: "service", title: "Cloudflared", sub: "Cloudflare Tunnel agent — public access without opening firewall ports",
              specs: [["Domain", "gurmanpannu.dev"], ["Backend", "Routes to Coolify on CT103"]] },
            { id: "s-uptime", type: "service", title: "Uptime Kuma", sub: "Service uptime and availability monitoring",
              specs: [["Port", "3001"], ["Hostname", "status.homelab"]] },
            { id: "s-n8n", type: "service", title: "n8n", sub: "Workflow automation platform for operational tasks",
              specs: [["Port", "5678"], ["Hostname", "n8n.homelab"]] },
            { id: "s-filebrowser", type: "service", title: "File Browser", sub: "Browser-based file management — web access without SSH",
              specs: [["Hostname", "filebrowser.homelab"]] },
            { id: "s-pulse", type: "service", title: "Pulse", sub: "Proxmox and Docker infrastructure monitoring",
              specs: [["Hostname", "pulse.homelab"]] },
            { id: "s-bambuddy", type: "service", title: "Bambuddy", sub: "Bambu Lab 3D printer monitoring and management" },
            { id: "s-slicer", type: "service", title: "Orca Slicer API", sub: "Programmatic 3D print slicing endpoint" }
          ]
        },
        { id: "ct101", type: "container", title: "CT101 · Primary Pi-hole", ip: "192.168.11.101",
          sub: "Primary DNS — ad blocking, internal .homelab resolution",
          specs: [["Port", "53 (DNS)"], ["Suffix", ".homelab"], ["Sync", "Replicated to secondary Pi-hole via Nebula Sync"]] },
        { id: "ct103", type: "container", title: "CT103 · Development", ip: "192.168.11.103",
          sub: "Application deployment via Coolify",
          hint: "2 services",
          children: [
            { id: "s-coolify", type: "service", title: "Coolify", sub: "Self-hosted PaaS — manages deployments, builds, and environments",
              specs: [["Port", "8000"]] },
            { id: "s-portfolio", type: "service", title: "gurmanpannu.dev", sub: "Personal portfolio — public via Cloudflare Tunnel",
              specs: [["Access", "Cloudflare Tunnel (no port forwarding)"], ["Migrated from", "Google Cloud Platform to self-hosted"]] }
          ]
        },
        { id: "ct104", type: "container", title: "CT104 · Media Server", ip: "192.168.11.104",
          sub: "Media streaming and library management — 4 cores, 4 GB RAM",
          hint: "6 services",
          children: [
            { id: "s-jellyfin", type: "service", title: "Jellyfin", sub: "Media streaming server with hardware transcoding",
              specs: [["Port", "8096"], ["Hostname", "jellyfin.homelab"], ["Transcoding", "Intel Quick Sync (HD 630)"], ["Priority", "Highest-priority service when resources are limited"]] },
            { id: "s-sonarr", type: "service", title: "Sonarr", sub: "TV and anime library organization and metadata management",
              specs: [["Port", "8989"]] },
            { id: "s-radarr", type: "service", title: "Radarr", sub: "Movie library organization and metadata management",
              specs: [["Port", "7878"]] },
            { id: "s-bazarr", type: "service", title: "Bazarr", sub: "Automated subtitle downloading and management",
              specs: [["Port", "6767"]] },
            { id: "s-prowlarr", type: "service", title: "Prowlarr", sub: "Centralized indexer management for Sonarr and Radarr",
              specs: [["Port", "9696"]] },
            { id: "s-seerr", type: "service", title: "Seerr", sub: "Media request interface — browse and request content for the library",
              specs: [["Port", "5055"]] }
          ]
        },
        { id: "vm108", type: "vm", title: "VM108 · OpenMediaVault NAS", ip: "192.168.11.108",
          sub: "Network-attached storage — RAID 5",
          specs: [["Resources", "2 cores, 2 GB RAM"], ["RAID", "RAID 5 — 3 × 8 TB Seagate IronWolf"], ["Usable", "~16 TB (one-disk fault tolerance)"], ["Protocols", "SMB for file access, NFS for media container mount"], ["Note", "Replaced a previous TrueNAS attempt — may revisit after hardware upgrade"]] }
      ]
    },

    {
      id: "thinkpad", type: "server",
      title: "Lenovo ThinkPad",
      sub: "Secondary Proxmox node — Intel i5-6200U, 8 GB RAM",
      ip: "192.168.10.2",
      hint: "3 containers + Tailscale",
      children: [
        { id: "ct105", type: "container", title: "CT105 · Secondary Pi-hole", ip: "192.168.12.105",
          sub: "DNS redundancy — synced automatically from primary",
          specs: [["Resources", "1 core, 512 MB RAM, 8 GB disk"], ["Purpose", "If primary Pi-hole goes down, DNS keeps working"]] },
        { id: "ct106", type: "container", title: "CT106 · Nebula Sync", ip: "192.168.12.106",
          sub: "DNS replication and remote Docker management",
          specs: [["Resources", "1 core, 256 MB RAM, 4 GB disk"], ["Services", "Nebula Sync, Portainer Agent"], ["Purpose", "Syncs Pi-hole configs automatically, enables remote container management via Portainer"]] },
        { id: "ct107", type: "container", title: "CT107 · Omada Controller", ip: "192.168.10.107",
          sub: "Centralized network device management",
          specs: [["VLAN", "10 (management)"], ["Port", "8043 (HTTPS)"], ["Manages", "ER605 router, TL-SG108E switch, EAP650 access point"]] },
        { id: "tp-tailscale", type: "remote", title: "Tailscale Subnet Router",
          sub: "Mesh VPN for remote access to all VLANs",
          specs: [["Host", "ThinkPad bare metal"], ["Routes", "VLAN 11, VLAN 12, Proxmox management"], ["Enables", "Remote Jellyfin, NAS access, Proxmox management, .homelab DNS from anywhere"]] }
      ]
    },

    {
      id: "remote", type: "remote",
      title: "Remote Access",
      sub: "Two paths into the lab — VPN and tunnel",
      hint: "2 methods",
      children: [
        { id: "r-tailscale", type: "remote", title: "Tailscale VPN",
          sub: "Private mesh VPN for full homelab access",
          specs: [["Router", "ThinkPad Proxmox host"], ["Scope", "All three VLANs (management, HP services, ThinkPad services)"], ["Devices", "Laptop, phone, desktop"], ["Enables", "Full internal access — services, NAS, Proxmox, .homelab DNS"]] },
        { id: "r-cloudflare", type: "remote", title: "Cloudflare Tunnel",
          sub: "Public ingress without exposing the network",
          specs: [["Domain", "gurmanpannu.dev"], ["Agent", "Cloudflared on CT100"], ["Backend", "Coolify on CT103"], ["Purpose", "Public portfolio access through a secure outbound tunnel — no firewall ports, no IP exposed"]] }
      ]
    },

    {
      id: "storage", type: "storage",
      title: "Storage",
      sub: "~26.5 TB raw across SSDs, HDDs, and NAS array",
      hint: "6 drives, 4 pools",
      children: [
        { id: "st-boot", type: "storage", title: "Kingston SA400S37 — 240 GB",
          sub: "Primary Proxmox boot SSD",
          specs: [["Pool", "local (128 GB) + local-lvm (130 GB)"]] },
        { id: "st-ssd", type: "storage", title: "SanDisk SD9TB8W — 256 GB",
          sub: "Additional SSD (USB-connected)",
          specs: [["Pool", "ssd-256gb — 233 GB usable, 51.9 GB used"]] },
        { id: "st-backup", type: "storage", title: "Toshiba MQ03ABB — 2 TB",
          sub: "Dedicated backup drive (USB-connected)",
          specs: [["Pool", "toshiba-backups — 1833 GB, 315.8 GB used"], ["Schedule", "Weekly automated Proxmox backups, zstandard compression"], ["Coverage", "All LXC containers and VMs"]] },
        { id: "st-nas", type: "storage", title: "NAS — 3 × Seagate IronWolf 8 TB",
          sub: "RAID 5 via OpenMediaVault — ~16 TB usable",
          specs: [["RAID", "Level 5 — one disk fault tolerance"], ["Raw", "24 TB across 3 drives"], ["Usable", "~16 TB after RAID and filesystem overhead"], ["Protocols", "SMB for file access, NFS for media container mount"]] }
      ]
    },

    {
      id: "cluster", type: "cluster",
      title: "Proxmox Cluster",
      sub: "homelab-cluster — 2 nodes, 6 cores, 16 GB RAM",
      specs: [
        ["Nodes", "homeserver (HP EliteDesk) + thinkpad (Lenovo)"],
        ["CPU", "6 physical cores, 8 threads combined"],
        ["RAM", "16 GB combined"],
        ["Workloads", "5 LXC containers + 1 VM"],
        ["Quorum", "Two-node quorate cluster"],
        ["DNS", ".homelab — dual Pi-hole instances"],
        ["Key hosts", "homeserver.homelab, thinkpad.homelab, jellyfin.homelab, portainer.homelab, status.homelab"]
      ]
    }
  ]
};

/* ═══ State ═══ */
let path = [];
let animating = false;
const view = document.getElementById("labView");
const bc = document.getElementById("breadcrumb");

function current() { return path.length ? path[path.length - 1] : TREE; }

/* ═══ Animated transitions ═══ */
function drillIn(child, clickedEl) {
  if (animating) return;
  animating = true;

  /* Mark the clicked card as active, siblings fade out */
  const allCards = view.querySelectorAll(".lab-node");
  allCards.forEach(el => {
    if (el === clickedEl) {
      el.classList.add("card-exit-active");
    } else {
      el.classList.add("card-exit-sibling");
    }
  });

  /* After cards animate out, render new view zooming in */
  setTimeout(() => {
    path.push(child);
    renderContent();
    renderBC();
    view.classList.add("zoom-in");

    view.addEventListener("animationend", function handler() {
      view.classList.remove("zoom-in");
      view.removeEventListener("animationend", handler);
      animating = false;
    });
  }, 220);
}

function drillOut(targetIndex) {
  if (animating) return;
  animating = true;

  /* Current content shrinks away */
  view.style.transition = "opacity 180ms ease, transform 180ms ease, filter 180ms ease";
  view.style.opacity = "0";
  view.style.transform = "scale(1.1)";
  view.style.filter = "blur(3px)";

  setTimeout(() => {
    view.style.transition = "";
    view.style.opacity = "";
    view.style.transform = "";
    view.style.filter = "";

    path = targetIndex < 0 ? [] : path.slice(0, targetIndex + 1);
    renderContent();
    renderBC();
    view.classList.add("zoom-out");

    view.addEventListener("animationend", function handler() {
      view.classList.remove("zoom-out");
      view.removeEventListener("animationend", handler);
      animating = false;
    });
  }, 180);
}

/* ═══ Render (no animation, just content) ═══ */
function renderContent() {
  const node = current();
  let h = "";

  /* Header */
  if (node.header) {
    h += `<div class="view-header"><h2>${node.header.title}</h2><p>${node.header.sub}</p></div>`;
  } else {
    let subtitle = node.sub || "";
    if (node.ip) subtitle += ` · <code>${node.ip}</code>`;
    h += `<div class="view-header"><h2>${node.title}</h2><p>${subtitle}</p></div>`;
  }

  /* If leaf with specs only */
  if (node.specs && !node.children) {
    h += renderLeaf(node);
    view.innerHTML = h;
    return;
  }

  /* Children grid */
  if (node.children) {
    const level = path.length === 0 ? "top-level" : path.length === 1 ? "detail-level" : "service-level";
    h += `<div class="lab-nodes ${level}">`;
    node.children.forEach(c => { h += renderCard(c); });
    h += "</div>";
  }

  view.innerHTML = h;
  bindClicks(node);
}

function renderCard(c) {
  const drillable = !!(c.children || c.specs);
  const isLeaf = !c.children && !c.specs;
  const labels = { network:"Network", server:"Server", container:"Container", vm:"Virtual machine", service:"Service", remote:"Remote access", storage:"Storage", cluster:"Cluster" };
  let h = `<div class="lab-node${isLeaf ? " leaf" : ""}" data-type="${c.type||"service"}" data-id="${c.id}" ${drillable ? 'tabindex="0" role="button"' : ""}>`;
  if (c.type && labels[c.type]) h += `<p class="n-tag">${labels[c.type]}</p>`;
  h += `<h3>${c.title}</h3>`;
  if (c.sub) h += `<p class="n-sub">${c.sub}</p>`;

  if (drillable && c.children) h += `<p class="n-arrow">${ARROW_SVG} Explore${c.hint ? " · " + c.hint : ""}</p>`;
  else if (drillable && c.specs) h += `<p class="n-arrow">${ARROW_SVG} Details</p>`;

  h += "</div>";
  return h;
}

function renderLeaf(node) {
  let h = `<div class="lab-nodes service-level"><div class="lab-node leaf" data-type="${node.type||"service"}">`;
  if (node.type) {
    const labels = { network:"Network", server:"Server", container:"Container", vm:"Virtual machine", service:"Service", remote:"Remote access", storage:"Storage", cluster:"Cluster" };
    h += `<p class="n-tag">${labels[node.type]||""}</p>`;
  }
  h += `<h3>${node.title}</h3>`;
  if (node.sub) h += `<p class="n-sub">${node.sub}</p>`;
  if (node.ip) h += `<p class="n-ip">${node.ip}</p>`;
  if (node.specs) {
    h += '<div class="spec-table">';
    node.specs.forEach(([l, v]) => { h += `<div class="spec-row"><span class="spec-label">${l}</span><span class="spec-val">${v}</span></div>`; });
    h += "</div>";
  }
  h += "</div></div>";
  return h;
}

function bindClicks(node) {
  if (!node.children) return;
  view.querySelectorAll(".lab-node[data-id]").forEach(el => {
    const child = node.children.find(c => c.id === el.dataset.id);
    if (!child || (!child.children && !child.specs)) return;
    const go = () => drillIn(child, el);
    el.addEventListener("click", go);
    el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
  });
}

/* ═══ Breadcrumb ═══ */
function renderBC() {
  let h = `<button onclick="nav(-1)">Home Lab</button>`;
  path.forEach((n, i) => {
    h += '<span class="bc-sep">›</span>';
    if (i === path.length - 1) h += `<span class="bc-current">${n.title}</span>`;
    else h += `<button onclick="nav(${i})">${n.title}</button>`;
  });
  bc.innerHTML = h;
}

function nav(i) {
  drillOut(i);
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && path.length && !animating) {
    drillOut(path.length - 2);
  }
});

/* Initial render */
renderContent();
renderBC();