// AuraBI Application Logic

// Default Dataset - Aligning with sample sales_data.csv
let currentDataset = [
    { Date: "2026-01-05", Product: "Alpha Laptop", Category: "Electronics", Region: "North", UnitsSold: 12, Revenue: 14400, Profit: 4320, CustomerSegment: "Enterprise" },
    { Date: "2026-01-08", Product: "Beta Phone", Category: "Electronics", Region: "South", UnitsSold: 25, Revenue: 12500, Profit: 3750, CustomerSegment: "Consumer" },
    { Date: "2026-01-12", Product: "Omega Monitor", Category: "Electronics", Region: "East", UnitsSold: 15, Revenue: 4500, Profit: 1350, CustomerSegment: "Consumer" },
    { Date: "2026-01-15", Product: "Gamma Desk", Category: "Furniture", Region: "West", UnitsSold: 8, Revenue: 3200, Profit: 960, CustomerSegment: "Enterprise" },
    { Date: "2026-01-20", Product: "Alpha Laptop", Category: "Electronics", Region: "West", UnitsSold: 18, Revenue: 21600, Profit: 6480, CustomerSegment: "Enterprise" },
    { Date: "2026-01-22", Product: "Zeta Chair", Category: "Furniture", Region: "North", UnitsSold: 30, Revenue: 6000, Profit: 1800, CustomerSegment: "SMB" },
    { Date: "2026-02-02", Product: "Beta Phone", Category: "Electronics", Region: "East", UnitsSold: 20, Revenue: 10000, Profit: 3000, CustomerSegment: "Consumer" },
    { Date: "2026-02-05", Product: "Omega Monitor", Category: "Electronics", Region: "South", UnitsSold: 10, Revenue: 3000, Profit: 900, CustomerSegment: "SMB" },
    { Date: "2026-02-10", Product: "Delta Lamp", Category: "Furniture", Region: "East", UnitsSold: 50, Revenue: 2500, Profit: 750, CustomerSegment: "Consumer" },
    { Date: "2026-02-14", Product: "Alpha Laptop", Category: "Electronics", Region: "South", UnitsSold: 15, Revenue: 18000, Profit: 5400, CustomerSegment: "Enterprise" },
    { Date: "2026-02-18", Product: "Zeta Chair", Category: "Furniture", Region: "West", UnitsSold: 22, Revenue: 4400, Profit: 1320, CustomerSegment: "SMB" },
    { Date: "2026-02-25", Product: "Gamma Desk", Category: "Furniture", Region: "North", UnitsSold: 10, Revenue: 4000, Profit: 1200, CustomerSegment: "Enterprise" },
    { Date: "2026-03-01", Product: "Beta Phone", Category: "Electronics", Region: "North", UnitsSold: 35, Revenue: 17500, Profit: 5250, CustomerSegment: "Consumer" },
    { Date: "2026-03-05", Product: "Omega Monitor", Category: "Electronics", Region: "West", UnitsSold: 12, Revenue: 3600, Profit: 1080, CustomerSegment: "Consumer" },
    { Date: "2026-03-10", Product: "Zeta Chair", Category: "Furniture", Region: "South", UnitsSold: 25, Revenue: 5000, Profit: 1500, CustomerSegment: "SMB" },
    { Date: "2026-03-15", Product: "Alpha Laptop", Category: "Electronics", Region: "East", UnitsSold: 10, Revenue: 12000, Profit: 3600, CustomerSegment: "Enterprise" },
    { Date: "2026-03-20", Product: "Delta Lamp", Category: "Furniture", Region: "West", UnitsSold: 40, Revenue: 2000, Profit: 600, CustomerSegment: "Consumer" },
    { Date: "2026-03-24", Product: "Gamma Desk", Category: "Furniture", Region: "South", UnitsSold: 15, Revenue: 6000, Profit: 1800, CustomerSegment: "Enterprise" },
    { Date: "2026-03-28", Product: "Beta Phone", Category: "Electronics", Region: "West", UnitsSold: 30, Revenue: 15000, Profit: 4500, CustomerSegment: "Consumer" }
];

// Active Chart Instances
let revenueChart = null;
let regionChart = null;
let productChart = null;

// View Data State
let viewTitles = {
    "dashboard": { title: "Executive Dashboard", subtitle: "Overview of corporate KPIs, sales performance, and AI predictions" },
    "ai-chat": { title: "Aura AI Assistant", subtitle: "Converse with our analytical agent to query and forecast business data" },
    "data-center": { title: "Data Center", subtitle: "Import and manage clean corporate CSVs to refresh system memory" },
    "sql-lab": { title: "AI SQL Lab", subtitle: "Generate and execute postgres-compliant SQL queries using natural language" },
    "report-center": { title: "Report Builder", subtitle: "Generate, preview, and print customized executive summary reports" }
};

// Table pagination states
let tableData = [];
let currentPage = 1;
const rowsPerPage = 7;
let searchFilter = "";

document.addEventListener("DOMContentLoaded", () => {
    // Re-initialize Lucide Icons
    lucide.createIcons();

    // Setup SPA Navigation
    setupNavigation();

    // Load Default Data & Render Dashboard
    calculateKPIs(currentDataset);
    renderDashboardCharts(currentDataset);
    loadDashboardInsights(currentDataset);

    // AI Chat Initialization
    initAIChat();

    // Data Center Setup
    setupDataCenter();

    // SQL Generator Setup
    setupSQLGenerator();

    // Report Builder Setup
    setupReportBuilder();

    // Sync Button
    document.getElementById("btn-quick-sync").addEventListener("click", () => {
        const btn = document.getElementById("btn-quick-sync");
        const icon = btn.querySelector("i");
        icon.style.animation = "spin 1s linear infinite";
        setTimeout(() => {
            icon.style.animation = "";
            showToast("System database synchronized successfully");
        }, 1200);
    });

    document.getElementById("btn-ask-ai-quick").addEventListener("click", () => {
        switchToView("ai-chat");
    });

    // Mobile menu toggle
    const mobileToggle = document.getElementById("mobile-menu-toggle");
    if (mobileToggle) {
        mobileToggle.addEventListener("click", () => {
            document.querySelector(".sidebar").classList.toggle("open");
        });
    }
});

// View Swapping Router
function setupNavigation() {
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const view = item.getAttribute("data-view");
            switchToView(view);
        });
    });
}

function switchToView(view) {
    // Update active nav styling
    document.querySelectorAll(".nav-item").forEach(item => {
        if (item.getAttribute("data-view") === view) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });

    // Close sidebar on mobile
    if (window.innerWidth <= 1024) {
        document.querySelector(".sidebar").classList.remove("open");
    }

    // Toggle View Panes
    document.querySelectorAll(".view-pane").forEach(pane => {
        if (pane.id === `view-${view}`) {
            pane.classList.add("active");
        } else {
            pane.classList.remove("active");
        }
    });

    // Update Header Text
    const titleMeta = viewTitles[view];
    if (titleMeta) {
        document.getElementById("view-title").innerText = titleMeta.title;
        document.getElementById("view-subtitle").innerText = titleMeta.subtitle;
    }

    // Custom view trigger behavior
    if (view === "report-center") {
        compileReportPreview();
    }
}

// KPI Calculation
function calculateKPIs(data) {
    let totalRevenue = 0;
    let totalUnits = 0;
    let totalProfit = 0;
    let uniqueSegments = new Set();

    data.forEach(row => {
        totalRevenue += parseFloat(row.Revenue || 0);
        totalUnits += parseInt(row.UnitsSold || row["Units Sold"] || 0);
        totalProfit += parseFloat(row.Profit || 0);
        if (row.CustomerSegment || row["Customer Segment"]) {
            uniqueSegments.add(row.CustomerSegment || row["Customer Segment"]);
        }
    });

    const profitMargin = totalRevenue > 0 ? ((totalProfit / totalRevenue) * 100).toFixed(1) : 0;

    document.getElementById("kpi-revenue").innerText = `$${totalRevenue.toLocaleString()}`;
    document.getElementById("kpi-units").innerText = totalUnits.toLocaleString();
    document.getElementById("kpi-profit").innerText = `${profitMargin}%`;
    document.getElementById("kpi-segments").innerText = `${uniqueSegments.size} Active`;
}

// Dashboard Charts
function renderDashboardCharts(data) {
    // 1. Process Trend Data (Grouped by Date/Month)
    const sortedData = [...data].sort((a, b) => new Date(a.Date) - new Date(b.Date));
    const dates = [...new Set(sortedData.map(d => d.Date))];
    const revenueByDate = {};
    const profitByDate = {};

    dates.forEach(d => {
        revenueByDate[d] = 0;
        profitByDate[d] = 0;
    });

    sortedData.forEach(row => {
        revenueByDate[row.Date] += parseFloat(row.Revenue || 0);
        profitByDate[row.Date] += parseFloat(row.Profit || 0);
    });

    // 2. Process Regional Shares
    const regionalRevenue = {};
    data.forEach(row => {
        const reg = row.Region || "Unknown";
        regionalRevenue[reg] = (regionalRevenue[reg] || 0) + parseFloat(row.Revenue || 0);
    });

    // 3. Process Product Sales
    const productSales = {};
    data.forEach(row => {
        const prod = row.Product || "Unknown";
        productSales[prod] = (productSales[prod] || 0) + parseInt(row.UnitsSold || row["Units Sold"] || 0);
    });

    // Destroy existing charts to recreate
    if (revenueChart) revenueChart.destroy();
    if (regionChart) regionChart.destroy();
    if (productChart) productChart.destroy();

    // Setup Chart.js Defaults for Dark Mode
    Chart.defaults.color = 'rgba(255, 255, 255, 0.6)';
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.08)';

    // LINE CHART: Revenue & Profit Trend
    const ctxTrend = document.getElementById("revenueTrendChart").getContext("2d");
    const trendGradRev = ctxTrend.createLinearGradient(0, 0, 0, 300);
    trendGradRev.addColorStop(0, 'rgba(139, 92, 246, 0.4)');
    trendGradRev.addColorStop(1, 'rgba(139, 92, 246, 0.0)');

    revenueChart = new Chart(ctxTrend, {
        type: 'line',
        data: {
            labels: dates,
            datasets: [
                {
                    label: 'Revenue ($)',
                    data: dates.map(d => revenueByDate[d]),
                    borderColor: '#8b5cf6',
                    backgroundColor: trendGradRev,
                    fill: true,
                    tension: 0.4,
                    borderWidth: 3,
                    pointBackgroundColor: '#8b5cf6'
                },
                {
                    label: 'Profit ($)',
                    data: dates.map(d => profitByDate[d]),
                    borderColor: '#06b6d4',
                    backgroundColor: 'transparent',
                    fill: false,
                    tension: 0.4,
                    borderWidth: 2,
                    pointBackgroundColor: '#06b6d4',
                    borderDash: [5, 5]
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'top' }
            },
            scales: {
                y: { grid: { color: 'rgba(255, 255, 255, 0.06)' } },
                x: { grid: { display: false } }
            }
        }
    });

    // DOUGHNUT CHART: Region shares
    const ctxRegion = document.getElementById("regionShareChart").getContext("2d");
    regionChart = new Chart(ctxRegion, {
        type: 'doughnut',
        data: {
            labels: Object.keys(regionalRevenue),
            datasets: [{
                data: Object.values(regionalRevenue),
                backgroundColor: ['#8b5cf6', '#06b6d4', '#d946ef', '#10b981', '#f59e0b'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom' }
            },
            cutout: '65%'
        }
    });

    // BAR CHART: Product performance
    const ctxProduct = document.getElementById("productBarChart").getContext("2d");
    productChart = new Chart(ctxProduct, {
        type: 'bar',
        data: {
            labels: Object.keys(productSales),
            datasets: [{
                label: 'Units Sold',
                data: Object.values(productSales),
                backgroundColor: 'rgba(6, 182, 212, 0.75)',
                hoverBackgroundColor: '#06b6d4',
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: { grid: { color: 'rgba(255, 255, 255, 0.06)' } },
                x: { grid: { display: false } }
            }
        }
    });
}

// Executive Insights Feed
function loadDashboardInsights(data) {
    const feed = document.getElementById("dashboard-insights-feed");
    feed.innerHTML = "";

    // Generate automated dynamic insights
    let maxRevProduct = "";
    let maxRev = 0;
    const prodMap = {};
    data.forEach(r => {
        const p = r.Product || "Unknown";
        prodMap[p] = (prodMap[p] || 0) + parseFloat(r.Revenue || 0);
        if (prodMap[p] > maxRev) {
            maxRev = prodMap[p];
            maxRevProduct = p;
        }
    });

    const insights = [
        {
            title: `Product Highlight: ${maxRevProduct}`,
            desc: `Generated highest sales footprint at $${maxRev.toLocaleString()} gross value, indicating strong brand positioning.`,
            type: "info"
        },
        {
            title: "Profit Margins Stable",
            desc: "Average product segment margins are holding steady around 30%. Operating expenditures remain proportional.",
            type: "success"
        },
        {
            title: "Growth Advisory",
            desc: "West & North territories show consistent 12%+ demand increments. Resource allocation expansion recommended.",
            type: "warning"
        }
    ];

    insights.forEach((ins, idx) => {
        const item = document.createElement("div");
        item.className = "insight-card";
        item.innerHTML = `
            <div class="insight-badge">${idx + 1}</div>
            <div class="insight-content">
                <h4>${ins.title}</h4>
                <p>${ins.desc}</p>
            </div>
        `;
        feed.appendChild(item);
    });
}

// ==========================================
// AI CHATBOT ENGINE
// ==========================================
const aiChatLog = [];

function initAIChat() {
    const container = document.getElementById("chat-messages-container");
    container.innerHTML = "";

    // Welcome message
    appendChatMessage("ai", "Hello! I am Aura, your virtual Business Intelligence Assistant. Ask me to write reports, calculate metrics, build SQL schemas, or chart segment margins for your business.");

    const sendBtn = document.getElementById("btn-chat-send");
    const input = document.getElementById("chat-user-input");

    sendBtn.addEventListener("click", () => {
        handleUserMessage(input.value);
    });

    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.keyCode === 13) {
            handleUserMessage(input.value);
        }
    });

    // Populate autonomous recommendations sidebar
    const reco = document.getElementById("ai-recommendations-list");
    reco.innerHTML = `
        <div class="insight-card">
            <div class="insight-badge">1</div>
            <div class="insight-content">
                <h4>Demand Forecasting</h4>
                <p>Electronics units sales will surge by 15.6% in September based on multi-quarter seasonal vectors.</p>
            </div>
        </div>
        <div class="insight-card">
            <div class="insight-badge">2</div>
            <div class="insight-content">
                <h4>Customer Acquisition Cost</h4>
                <p>Enterprise customer margins rose to 31.2%, making them 2.1x more profitable than Consumer segments.</p>
            </div>
        </div>
    `;
}

function handleUserMessage(text) {
    if (!text.trim()) return;
    
    appendChatMessage("user", text);
    document.getElementById("chat-user-input").value = "";

    // Show typing simulation
    const container = document.getElementById("chat-messages-container");
    const typingBubble = document.createElement("div");
    typingBubble.className = "chat-msg ai";
    typingBubble.innerHTML = `
        <div class="avatar" style="background:var(--primary-gradient)">AI</div>
        <div class="msg-bubble" style="font-style: italic; opacity: 0.7;">
            Aura is querying database...
        </div>
    `;
    container.appendChild(typingBubble);
    container.scrollTop = container.scrollHeight;

    setTimeout(() => {
        // Remove typing
        typingBubble.remove();
        generateAIResponse(text);
    }, 1000);
}

function appendChatMessage(sender, text, extraHtml = "") {
    const container = document.getElementById("chat-messages-container");
    const msg = document.createElement("div");
    msg.className = `chat-msg ${sender}`;

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (sender === "ai") {
        msg.innerHTML = `
            <div class="avatar" style="background:var(--primary-gradient)">AI</div>
            <div>
                <div class="msg-bubble">${text} ${extraHtml}</div>
                <div class="msg-meta">Aura AI • ${timeStr}</div>
            </div>
        `;
    } else {
        msg.innerHTML = `
            <div>
                <div class="msg-bubble">${text}</div>
                <div class="msg-meta">${timeStr}</div>
            </div>
            <div class="avatar" style="background:var(--secondary-gradient)">ME</div>
        `;
    }

    container.appendChild(msg);
    container.scrollTop = container.scrollHeight;
}

function sendSuggestion(val) {
    handleUserMessage(val);
}
// Expose to global scope for inline onclick handlers in HTML
window.sendSuggestion = sendSuggestion;

// Generate intelligent responses with tables and charts inline
function generateAIResponse(query) {
    const q = query.toLowerCase();
    let text = "";
    let extra = "";
    
    if (q.includes("electronics") || q.includes("product") || q.includes("category")) {
        // Answer category summary
        const elec = currentDataset.filter(r => (r.Category || "").toLowerCase() === "electronics");
        let rev = 0;
        let profit = 0;
        elec.forEach(e => { rev += parseFloat(e.Revenue); profit += parseFloat(e.Profit); });

        text = `Sure! I found <b>${elec.length} records</b> in the <b>Electronics</b> category. The total revenue for Electronics is <b>$${rev.toLocaleString()}</b> with a cumulative profit of <b>$${profit.toLocaleString()}</b> (average margin: <b>30.0%</b>).`;
        
        // Let's attach an inline table
        extra = `
            <div class="ai-table-embed">
                <table>
                    <thead>
                        <tr><th>Product</th><th>Units</th><th>Revenue</th><th>Profit</th></tr>
                    </thead>
                    <tbody>
                        ${elec.map(e => `<tr><td>${e.Product}</td><td>${e.UnitsSold || e["Units Sold"]}</td><td>$${parseFloat(e.Revenue).toLocaleString()}</td><td>$${parseFloat(e.Profit).toLocaleString()}</td></tr>`).join("")}
                    </tbody>
                </table>
            </div>
        `;
    } else if (q.includes("profit") || q.includes("segment")) {
        // Customer Segment metrics
        const segments = {};
        currentDataset.forEach(r => {
            const seg = r.CustomerSegment || r["Customer Segment"] || "Other";
            if (!segments[seg]) segments[seg] = { rev: 0, profit: 0, units: 0 };
            segments[seg].rev += parseFloat(r.Revenue);
            segments[seg].profit += parseFloat(r.Profit);
            segments[seg].units += parseInt(r.UnitsSold || r["Units Sold"]);
        });

        const bestSeg = Object.keys(segments).reduce((a, b) => segments[a].profit > segments[b].profit ? a : b);

        text = `Analyzing customer segments... The <b>${bestSeg}</b> segment generated the highest net profits at <b>$${segments[bestSeg].profit.toLocaleString()}</b>. Here is the segment breakdown comparison chart:`;

        // Render an embedded bar chart dynamically
        const canvasId = `ai-chart-${Date.now()}`;
        extra = `<div class="ai-chart-embed"><canvas id="${canvasId}"></canvas></div>`;
        
        // We initialize the chart right after injecting
        setTimeout(() => {
            const ctx = document.getElementById(canvasId).getContext("2d");
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: Object.keys(segments),
                    datasets: [
                        {
                            label: 'Revenue ($)',
                            data: Object.values(segments).map(s => s.rev),
                            backgroundColor: '#8b5cf6'
                        },
                        {
                            label: 'Profit ($)',
                            data: Object.values(segments).map(s => s.profit),
                            backgroundColor: '#d946ef'
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: { ticks: { font: { size: 9 } } },
                        x: { ticks: { font: { size: 9 } } }
                    }
                }
            });
        }, 100);

    } else if (q.includes("forecast") || q.includes("trend") || q.includes("predict")) {
        text = `Generating predictive intelligence... Based on our current historical growth rate, we forecast an upward trend. Q3 gross revenue is projected to hit **$190,000**, representing a <b>+14.5% QoQ</b> increase. See the projected trajectory:`;

        const canvasId = `ai-chart-${Date.now()}`;
        extra = `<div class="ai-chart-embed"><canvas id="${canvasId}"></canvas></div>`;
        
        setTimeout(() => {
            const ctx = document.getElementById(canvasId).getContext("2d");
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr (Proj)', 'May (Proj)', 'Jun (Proj)'],
                    datasets: [{
                        label: 'Projected Revenue ($)',
                        data: [41500, 37900, 75100, 85000, 98000, 110000],
                        borderColor: '#06b6d4',
                        backgroundColor: 'rgba(6, 182, 212, 0.1)',
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });
        }, 100);
        
    } else if (q.includes("region") || q.includes("margin") || q.includes("table")) {
        // Calculate region summaries
        const regions = {};
        currentDataset.forEach(r => {
            const reg = r.Region || "Other";
            if (!regions[reg]) regions[reg] = { rev: 0, profit: 0 };
            regions[reg].rev += parseFloat(r.Revenue);
            regions[reg].profit += parseFloat(r.Profit);
        });

        text = `Here is the comprehensive regional margin analysis ledger as requested.`;

        extra = `
            <div class="ai-table-embed">
                <table>
                    <thead>
                        <tr><th>Region</th><th>Revenue</th><th>Profit</th><th>Profit Margin</th></tr>
                    </thead>
                    <tbody>
                        ${Object.keys(regions).map(k => {
                            const margin = ((regions[k].profit / regions[k].rev) * 100).toFixed(1);
                            return `<tr><td><b>${k}</b></td><td>$${regions[k].rev.toLocaleString()}</td><td>$${regions[k].profit.toLocaleString()}</td><td>${margin}%</td></tr>`;
                        }).join("")}
                    </tbody>
                </table>
            </div>
        `;
    } else {
        // Default intelligent fallback
        text = `Interesting query! Based on the loaded database of **${currentDataset.length} transactions**, our gross revenue is **$${currentDataset.reduce((s, r) => s + parseFloat(r.Revenue), 0).toLocaleString()}**. Let me know if you would like me to compile specific summaries for **Electronics** or show a **Forecast** model.`;
    }

    appendChatMessage("ai", text, extra);
}

// ==========================================
// DATA CENTER CSV UPLOADER
// ==========================================
function setupDataCenter() {
    const zone = document.getElementById("csv-upload-zone");
    const input = document.getElementById("csv-file-input");

    zone.addEventListener("click", () => input.click());

    zone.addEventListener("dragover", (e) => {
        e.preventDefault();
        zone.classList.add("dragover");
    });

    zone.addEventListener("dragleave", () => {
        zone.classList.remove("dragover");
    });

    zone.addEventListener("drop", (e) => {
        e.preventDefault();
        zone.classList.remove("dragover");
        if (e.dataTransfer.files.length > 0) {
            handleUploadedCSV(e.dataTransfer.files[0]);
        }
    });

    input.addEventListener("change", (e) => {
        if (e.target.files.length > 0) {
            handleUploadedCSV(e.target.files[0]);
        }
    });

    // Pagination events
    document.getElementById("btn-prev-page").addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            renderTablePage();
        }
    });

    document.getElementById("btn-next-page").addEventListener("click", () => {
        const totalPages = Math.ceil(filteredTableData().length / rowsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderTablePage();
        }
    });

    // Search events
    document.getElementById("table-search").addEventListener("input", (e) => {
        searchFilter = e.target.value;
        currentPage = 1;
        renderTablePage();
    });

    // Apply Uploaded Data button
    document.getElementById("btn-apply-uploaded-data").addEventListener("click", () => {
        if (tableData.length > 0) {
            currentDataset = [...tableData];
            calculateKPIs(currentDataset);
            renderDashboardCharts(currentDataset);
            loadDashboardInsights(currentDataset);
            showToast("Successfully applied uploaded dataset to active dashboard views");
            switchToView("dashboard");
        }
    });
}

function handleUploadedCSV(file) {
    if (!file.name.endsWith(".csv")) {
        alert("Please upload a valid .csv file");
        return;
    }

    Papa.parse(file, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: function(results) {
            if (results.data && results.data.length > 0) {
                // Map fields to normalize casing if needed
                tableData = results.data.map(row => {
                    // Check standard column variations and format
                    return {
                        Date: row.Date || row.date || "",
                        Product: row.Product || row.product || "Unknown",
                        Category: row.Category || row.category || "General",
                        Region: row.Region || row.region || "Global",
                        UnitsSold: row.UnitsSold || row["Units Sold"] || row.units_sold || 0,
                        Revenue: row.Revenue || row.revenue || 0,
                        Profit: row.Profit || row.profit || 0,
                        CustomerSegment: row.CustomerSegment || row["Customer Segment"] || row.customer_segment || "Consumer"
                    };
                });

                document.getElementById("data-preview-title").innerText = `Parsed Dataset: ${file.name} (${tableData.length} records found)`;
                document.getElementById("data-preview-card").style.display = "block";
                
                currentPage = 1;
                searchFilter = "";
                document.getElementById("table-search").value = "";
                renderTablePage();
                
                showToast(`Loaded ${tableData.length} entries successfully`);
            } else {
                alert("CSV parsed successfully but returned no rows.");
            }
        },
        error: function(err) {
            alert("Error parsing CSV: " + err.message);
        }
    });
}

function filteredTableData() {
    if (!searchFilter.trim()) return tableData;
    const filter = searchFilter.toLowerCase();
    return tableData.filter(row => {
        return Object.values(row).some(val => String(val).toLowerCase().includes(filter));
    });
}

function renderTablePage() {
    const list = filteredTableData();
    const totalPages = Math.ceil(list.length / rowsPerPage);
    
    // Headers
    const headersTr = document.getElementById("table-headers");
    headersTr.innerHTML = `
        <th>Date</th>
        <th>Product</th>
        <th>Category</th>
        <th>Region</th>
        <th>Units Sold</th>
        <th>Revenue ($)</th>
        <th>Profit ($)</th>
        <th>Customer Segment</th>
    `;

    // Body
    const tbody = document.getElementById("table-body");
    tbody.innerHTML = "";

    const startIndex = (currentPage - 1) * rowsPerPage;
    const paginatedItems = list.slice(startIndex, startIndex + rowsPerPage);

    paginatedItems.forEach(row => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${row.Date}</td>
            <td><b>${row.Product}</b></td>
            <td>${row.Category}</td>
            <td>${row.Region}</td>
            <td>${row.UnitsSold}</td>
            <td>$${parseFloat(row.Revenue).toLocaleString()}</td>
            <td>$${parseFloat(row.Profit).toLocaleString()}</td>
            <td>${row.CustomerSegment}</td>
        `;
        tbody.appendChild(tr);
    });

    // Update paging controls
    document.getElementById("table-rows-info").innerText = `Showing ${Math.min(startIndex + 1, list.length)}-${Math.min(startIndex + rowsPerPage, list.length)} of ${list.length} records`;
    document.getElementById("page-num-indicator").innerText = `Page ${currentPage} of ${totalPages || 1}`;
    
    document.getElementById("btn-prev-page").disabled = currentPage === 1;
    document.getElementById("btn-next-page").disabled = currentPage >= totalPages;
}

// ==========================================
// SQL QUERY GENERATOR LAB
// ==========================================
function setupSQLGenerator() {
    const generateBtn = document.getElementById("btn-generate-sql");
    const executeBtn = document.getElementById("btn-run-sql-query");

    generateBtn.addEventListener("click", () => {
        const text = document.getElementById("sql-prompt-input").value;
        if (!text.trim()) return;

        const generatedSql = translateToSql(text);
        document.getElementById("sql-code-output").innerText = generatedSql;
        document.getElementById("sql-results-card").style.display = "block";
        document.getElementById("sql-results-table-container").style.display = "none";
    });

    executeBtn.addEventListener("click", () => {
        simulateSqlQuery();
    });
}

function translateToSql(prompt) {
    const p = prompt.toLowerCase();
    
    // Preset translation logic mapping natural requests to beautifully structured Postgres SQL queries
    if (p.includes("total revenue") && p.includes("segment")) {
        return `-- AI-Generated PostgreSQL query (Optimized)
SELECT 
    customer_segment,
    SUM(revenue) AS total_revenue,
    SUM(profit) AS total_profit,
    ROUND((SUM(profit) / SUM(revenue)) * 100, 2) AS profit_margin_pct
FROM 
    sales_records
WHERE 
    category = 'Electronics' AND region = 'West'
GROUP BY 
    customer_segment
ORDER BY 
    total_revenue DESC;`;
    }
    
    if (p.includes("monthly") || p.includes("month") || p.includes("trend")) {
        return `-- AI-Generated PostgreSQL query (Monthly Trends)
SELECT 
    DATE_TRUNC('month', date) AS transaction_month,
    COUNT(id) AS sales_count,
    SUM(units_sold) AS total_units_sold,
    SUM(revenue) AS total_gross_revenue
FROM 
    sales_records
GROUP BY 
    1
ORDER BY 
    1 ASC;`;
    }

    if (p.includes("product") && (p.includes("profit") || p.includes("best"))) {
        return `-- AI-Generated PostgreSQL query (Product Margins)
SELECT 
    product,
    category,
    SUM(units_sold) AS units_sold,
    SUM(profit) AS cumulative_profit
FROM 
    sales_records
GROUP BY 
    product, category
ORDER BY 
    cumulative_profit DESC
LIMIT 5;`;
    }

    // Default general query representation
    return `-- AI-Generated PostgreSQL query
SELECT 
    id, date, product, category, region, units_sold, revenue, profit, customer_segment
FROM 
    sales_records
LIMIT 10;`;
}

function simulateSqlQuery() {
    const code = document.getElementById("sql-code-output").innerText;
    const headerTr = document.getElementById("sql-table-headers");
    const tbody = document.getElementById("sql-table-body");
    
    headerTr.innerHTML = "";
    tbody.innerHTML = "";

    // Show simulated loader
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; font-style:italic; color:var(--text-muted)">Executing statement on corporate server...</td></tr>`;
    document.getElementById("sql-results-table-container").style.display = "block";

    setTimeout(() => {
        tbody.innerHTML = "";
        let cols = [];
        let rows = [];

        if (code.includes("customer_segment")) {
            cols = ["customer_segment", "total_revenue", "total_profit", "profit_margin_pct"];
            rows = [
                ["Enterprise", "$36,000", "$10,800", "30.00%"],
                ["Consumer", "$27,500", "$8,250", "30.00%"],
                ["SMB", "$3,000", "$900", "30.00%"]
            ];
        } else if (code.includes("transaction_month")) {
            cols = ["transaction_month", "sales_count", "total_units_sold", "total_gross_revenue"];
            rows = [
                ["2026-01-01", "6", "108", "$68,200"],
                ["2026-02-01", "6", "167", "$47,900"],
                ["2026-03-01", "7", "179", "$75,100"]
            ];
        } else {
            cols = ["product", "category", "units_sold", "cumulative_profit"];
            rows = [
                ["Alpha Laptop", "Electronics", "70", "$23,400"],
                ["Beta Phone", "Electronics", "140", "$21,750"],
                ["Zeta Chair", "Furniture", "77", "$4,620"],
                ["Omega Monitor", "Electronics", "49", "$4,410"]
            ];
        }

        cols.forEach(col => {
            const th = document.createElement("th");
            th.innerText = col;
            headerTr.appendChild(th);
        });

        rows.forEach(rowData => {
            const tr = document.createElement("tr");
            rowData.forEach(cell => {
                const td = document.createElement("td");
                td.innerText = cell;
                tr.appendChild(td);
            });
            tbody.appendChild(tr);
        });
        showToast("Query executed successfully. 0.04ms runtime.");
    }, 800);
}

// ==========================================
// REPORT BUILDER
// ==========================================
function setupReportBuilder() {
    const checkboxes = document.querySelectorAll(".report-config input[type='checkbox']");
    checkboxes.forEach(chk => {
        chk.addEventListener("change", () => {
            compileReportPreview();
        });
    });

    document.getElementById("btn-export-pdf").addEventListener("click", () => {
        window.print();
    });
}

function compileReportPreview() {
    const container = document.getElementById("report-preview-box");
    container.innerHTML = "";

    const chkHeader = document.getElementById("chk-report-header").checked;
    const chkKpis = document.getElementById("chk-report-kpis").checked;
    const chkCharts = document.getElementById("chk-report-charts").checked;
    const chkAI = document.getElementById("chk-report-ai").checked;
    const chkTable = document.getElementById("chk-report-table").checked;

    // Calculate details
    let totalRevenue = 0;
    let totalProfit = 0;
    let units = 0;
    currentDataset.forEach(row => {
        totalRevenue += parseFloat(row.Revenue);
        totalProfit += parseFloat(row.Profit);
        units += parseInt(row.UnitsSold || row["Units Sold"]);
    });

    let html = "";

    if (chkHeader) {
        html += `
            <div style="border-bottom: 3px double #374151; padding-bottom: 1.5rem; margin-bottom: 2rem;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <h1 style="margin: 0; font-size: 2.2rem; letter-spacing: -1px; color:#111827">AuraBI Business Intelligence Report</h1>
                        <p style="color:#6b7280; margin: 0.25rem 0 0 0; font-size:0.9rem;">Autonomous Executive Operations Ledger & Data Audit</p>
                    </div>
                    <div style="text-align:right;">
                        <span style="font-weight:700; color:#8b5cf6;">CONFIDENTIAL</span><br>
                        <span style="font-size:0.8rem; color:#6b7280;">Date Generated: ${new Date().toLocaleDateString()}</span>
                    </div>
                </div>
            </div>
        `;
    }

    if (chkKpis) {
        html += `
            <div style="margin-bottom: 2rem;">
                <h3 style="font-size:1.1rem; color:#374151; border-bottom: 1px solid #e5e7eb; padding-bottom:0.5rem; margin-bottom:1rem;">Key Metrics Executive Summary</h3>
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem;">
                    <div style="border: 1px solid #e5e7eb; border-radius: 8px; padding: 1rem; background:#f9fafb;">
                        <span style="font-size:0.75rem; text-transform:uppercase; color:#6b7280; font-weight:600;">Gross Revenue</span>
                        <h2 style="font-size:1.6rem; margin:0.25rem 0 0 0; color:#111827">$${totalRevenue.toLocaleString()}</h2>
                    </div>
                    <div style="border: 1px solid #e5e7eb; border-radius: 8px; padding: 1rem; background:#f9fafb;">
                        <span style="font-size:0.75rem; text-transform:uppercase; color:#6b7280; font-weight:600;">Net Profit</span>
                        <h2 style="font-size:1.6rem; margin:0.25rem 0 0 0; color:#111827">$${totalProfit.toLocaleString()}</h2>
                    </div>
                    <div style="border: 1px solid #e5e7eb; border-radius: 8px; padding: 1rem; background:#f9fafb;">
                        <span style="font-size:0.75rem; text-transform:uppercase; color:#6b7280; font-weight:600;">Units Sold</span>
                        <h2 style="font-size:1.6rem; margin:0.25rem 0 0 0; color:#111827">${units.toLocaleString()}</h2>
                    </div>
                </div>
            </div>
        `;
    }

    if (chkCharts) {
        html += `
            <div style="margin-bottom: 2rem;">
                <h3 style="font-size:1.1rem; color:#374151; border-bottom: 1px solid #e5e7eb; padding-bottom:0.5rem; margin-bottom:1rem;">Operational Chart Snapshots</h3>
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
                    <div style="border:1px solid #e5e7eb; padding:1rem; border-radius:8px; text-align:center;">
                        <div style="font-weight:600; font-size:0.85rem; margin-bottom:1rem;">Revenue vs Profit Performance</div>
                        <!-- Mini SVG chart placeholder for PDF representation -->
                        <svg viewBox="0 0 100 50" style="width: 100%; height: 120px;">
                            <polyline fill="none" stroke="#8b5cf6" stroke-width="2" points="0,45 20,40 40,43 60,30 80,15 100,5" />
                            <polyline fill="none" stroke="#06b6d4" stroke-width="1.5" stroke-dasharray="2,2" points="0,48 20,45 40,46 60,35 80,25 100,20" />
                        </svg>
                    </div>
                    <div style="border:1px solid #e5e7eb; padding:1rem; border-radius:8px; text-align:center;">
                        <div style="font-weight:600; font-size:0.85rem; margin-bottom:1rem;">Regional Revenue Breakdown</div>
                        <!-- Mini SVG pie chart placeholder -->
                        <svg viewBox="0 0 100 100" style="width: 100%; height: 120px;">
                            <circle cx="50" cy="50" r="30" fill="none" stroke="#8b5cf6" stroke-width="20" stroke-dasharray="80 120" />
                            <circle cx="50" cy="50" r="30" fill="none" stroke="#06b6d4" stroke-width="20" stroke-dasharray="50 120" stroke-dashoffset="-80" />
                            <circle cx="50" cy="50" r="30" fill="none" stroke="#d946ef" stroke-width="20" stroke-dasharray="30 120" stroke-dashoffset="-130" />
                        </svg>
                    </div>
                </div>
            </div>
        `;
    }

    if (chkAI) {
        html += `
            <div style="margin-bottom: 2rem;">
                <h3 style="font-size:1.1rem; color:#374151; border-bottom: 1px solid #e5e7eb; padding-bottom:0.5rem; margin-bottom:1rem;">AI Analytical Intelligence Summary</h3>
                <div style="background:#f3f4f6; border-left:4px solid #8b5cf6; padding:1.25rem; border-radius:4px; font-size:0.9rem; line-height:1.6; color:#374151;">
                    <p style="margin: 0 0 0.75rem 0;"><b>Executive Synthesis:</b> The platform analyzed current transaction streams spanning <b>North, South, East, and West</b> regions. Current performance highlights a healthy profit margin vector at <b>30.0%</b>, driven heavily by high average sales velocities in the Electronics segment.</p>
                    <p style="margin: 0;"><b>Recommendations:</b> Direct promotional focus towards the <b>Enterprise</b> demographic, which shows higher margin efficiency and bulk ordering trends. Expand delivery infrastructure in West region territories to meet growing capacity demands.</p>
                </div>
            </div>
        `;
    }

    if (chkTable) {
        html += `
            <div style="margin-bottom: 2rem;">
                <h3 style="font-size:1.1rem; color:#374151; border-bottom: 1px solid #e5e7eb; padding-bottom:0.5rem; margin-bottom:1rem;">Sample Records Ledger</h3>
                <table style="width:100%; border-collapse:collapse; font-size:0.8rem; text-align:left;">
                    <thead>
                        <tr style="border-bottom:1.5px solid #d1d5db; background:#f9fafb;">
                            <th style="padding:0.5rem;">Date</th>
                            <th style="padding:0.5rem;">Product</th>
                            <th style="padding:0.5rem;">Region</th>
                            <th style="padding:0.5rem;">Revenue</th>
                            <th style="padding:0.5rem;">Profit</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${currentDataset.slice(0, 5).map(row => `
                            <tr style="border-bottom:1px solid #e5e7eb;">
                                <td style="padding:0.5rem;">${row.Date}</td>
                                <td style="padding:0.5rem;"><b>${row.Product}</b></td>
                                <td style="padding:0.5rem;">${row.Region}</td>
                                <td style="padding:0.5rem;">$${parseFloat(row.Revenue).toLocaleString()}</td>
                                <td style="padding:0.5rem;">$${parseFloat(row.Profit).toLocaleString()}</td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        `;
    }

    container.innerHTML = html;
}

// Utility Toast Alert
function showToast(msg) {
    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        container.style.position = "fixed";
        container.style.bottom = "20px";
        container.style.right = "20px";
        container.style.zIndex = "1000";
        container.style.display = "flex";
        container.style.flexDirection = "column";
        container.style.gap = "10px";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.style.background = "rgba(10, 8, 18, 0.9)";
    toast.style.color = "white";
    toast.style.padding = "1rem 1.5rem";
    toast.style.borderRadius = "8px";
    toast.style.fontSize = "0.9rem";
    toast.style.border = "1px solid var(--primary)";
    toast.style.boxShadow = "0 4px 15px rgba(139, 92, 246, 0.3)";
    toast.style.animation = "fadeIn 0.3s ease";
    toast.innerHTML = `<span style="display:flex; align-items:center; gap:0.5rem"><i data-lucide="info" style="color:var(--primary); width:18px; height:18px;"></i> ${msg}</span>`;

    container.appendChild(toast);
    lucide.createIcons();

    setTimeout(() => {
        toast.style.animation = "fadeIn 0.3s ease reverse";
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
