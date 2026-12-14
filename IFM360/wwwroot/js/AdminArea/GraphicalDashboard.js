$(document).ready(function () {

    // ==========================================
    // 1. DOM ELEMENTS
    // ==========================================

    const monthFilter = document.getElementById("monthFilter");
    const yearFilter = document.getElementById("yearFilter");
    const fromDate = document.getElementById("fromDate");
    const toDate = document.getElementById("toDate");

    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1;

    // Chart instances
    let visitorStatusChart = null;
    let monthlyVisitorTrendChart = null;
    let purposeChart = null;
    let visitorTypeChart = null;


    // ==========================================
    // 2. FILL YEAR DROPDOWN
    // ==========================================

    if (yearFilter) {

        yearFilter.innerHTML = "";

        for (let year = currentYear; year >= currentYear - 5; year--) {

            const option = document.createElement("option");

            option.value = year;
            option.textContent = year;

            yearFilter.appendChild(option);
        }

        yearFilter.value = currentYear;
    }

    if (monthFilter) {
        monthFilter.value = currentMonth;
    }


    // ==========================================
    // 3. FORMAT DATE
    // ==========================================

    function formatDate(date) {

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }


    // ==========================================
    // 4. SET DATES ACCORDING TO MONTH AND YEAR
    // ==========================================

    function setMonthYearDates() {

        if (!monthFilter || !yearFilter || !fromDate || !toDate) {
            return;
        }

        const month = parseInt(monthFilter.value);
        const year = parseInt(yearFilter.value);

        let startDate;
        let endDate;

        if (month === 0) {

            // All Months

            startDate = new Date(year, 0, 1);

            endDate = year === currentYear
                ? currentDate
                : new Date(year, 11, 31);

        } else {

            // Selected Month

            startDate = new Date(year, month - 1, 1);

            endDate = (year === currentYear && month === currentMonth)
                ? currentDate
                : new Date(year, month, 0);
        }

        fromDate.value = formatDate(startDate);
        toDate.value = formatDate(endDate);
    }


    // ==========================================
    // 5. PARSE API RESPONSE
    // ==========================================

    function parseResponse(responseData) {

        let data = responseData;

        if (typeof data === "string") {
            data = JSON.parse(data);
        }

        return data;
    }


    // ==========================================
    // 6. LOAD COMPLETE DASHBOARD
    // SINGLE API CALL
    // ==========================================

    const loadCompleteDashboard = async (from, to) => {

        try {

            const baseUrl = (localStorage.getItem("Url") || "")
                .replace(/\/+$/, "");

            const queryParams = new URLSearchParams({
                fromDate: from,
                toDate: to
            });

            const url =
                `${baseUrl}/AdminArea/GetCompleteVisitorDashboard?${queryParams}`;

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(
                    "Dashboard API failed: " + response.status
                );
            }

            const responseData = await response.json();

            const data = parseResponse(responseData);




            // ----------------------------------
            // 1. DASHBOARD CARDS
            // ----------------------------------

            const dashboard = data.DashboardCards?.[0] || {};

            const cardValues = {

                totalVisitorEntries:
                    dashboard.TotalVisitorEntries ?? 0,

                uniqueVisitors:
                    dashboard.UniqueVisitors ?? 0,

                totalCurrentlyInside:
                    dashboard.CurrentlyInsideVisitors ?? 0,

                totalAcceptedVisitor:
                    dashboard.AcceptedVisitors ?? 0,

                totalRejectedVisitor:
                    dashboard.RejectedVisitors ?? 0,

                totalWaitedVisitor:
                    dashboard.WaitingVisitors ?? 0

            };

            Object.entries(cardValues).forEach(([id, value]) => {

                const element = document.getElementById(id);

                if (element) {
                    element.innerText = value;
                }

            });


            // ----------------------------------
            // 2. VISITOR STATUS
            // ----------------------------------

            loadVisitorStatusChart(
                data.VisitorStatus || []
            );


            // ----------------------------------
            // 3. MONTHLY VISITOR TREND
            // ----------------------------------

            loadMonthlyVisitorTrend(
                data.MonthlyVisitorTrend || []
            );


            // ----------------------------------
            // 4. PURPOSE OF VISIT
            // ----------------------------------

            loadPurposeOfVisit(
                data.PurposeOfVisit || []
            );


            // ----------------------------------
            // 5. VISITOR TYPE DISTRIBUTION
            // ----------------------------------

            loadVisitorTypeDistribution(
                data.VisitorTypeDistribution || []
            );


            // ----------------------------------
            // 6. RECENT VISITORS
            // ----------------------------------

            loadRecentVisitors(
                data.RecentVisitors || []
            );

        }
        catch (error) {

            console.error("Complete Dashboard Error:", error);

        }

    };


    // ==========================================
    // 7. VISITOR STATUS CHART
    // ==========================================

    function loadVisitorStatusChart(statusData) {

        const canvas = document.getElementById("visitorStatusChart");

        if (!canvas) {
            console.error("visitorStatusChart canvas not found");
            return;
        }

        const labels = statusData.map(
            item => item.VisitorStatus
        );

        const counts = statusData.map(
            item => Number(item.TotalVisitors) || 0
        );

        if (visitorStatusChart) {
            visitorStatusChart.destroy();
            visitorStatusChart = null;
        }

        visitorStatusChart = new Chart(canvas, {

            type: "doughnut",

            data: {

                labels: labels,

                datasets: [{

                    data: counts,

                    backgroundColor: [
                        "#14B8A6",
                        "#F9A51A"
                    ],

                    borderWidth: 0,
                    hoverOffset: 8

                }]

            },

            options: {

                responsive: true,
                maintainAspectRatio: false,
                cutout: "65%",

                plugins: {

                    legend: {
                        position: "bottom"
                    },

                    tooltip: {

                        callbacks: {

                            label: function (context) {

                                return `${context.label}: ${context.raw}`;

                            }

                        }

                    }

                }

            }

        });

    }


    // ==========================================
    // 8. MONTHLY VISITOR TREND
    // ==========================================

    function loadMonthlyVisitorTrend(monthlyData) {

        const canvas = document.getElementById("monthlyVisitorChart");

        if (!canvas) {
            console.error("monthlyVisitorChart canvas not found");
            return;
        }

        const monthLabels = monthlyData.map(
            item => item.MonthName
        );

        const newVisitors = monthlyData.map(
            item => Number(item.NewVisitors) || 0
        );

        const repeatedVisitors = monthlyData.map(
            item => Number(item.RepeatedVisitors) || 0
        );

        const chartData = {

            labels: monthLabels,

            datasets: [

                {
                    type: "bar",
                    label: "New Visitors",
                    data: newVisitors,
                    backgroundColor: "#3478e5",
                    borderRadius: 4,
                    order: 2
                },

                {
                    type: "bar",
                    label: "Repeated Visitors",
                    data: repeatedVisitors,
                    backgroundColor: "#f5a623",
                    borderRadius: 4,
                    order: 1
                }

            ]

        };

        if (monthlyVisitorTrendChart) {

            monthlyVisitorTrendChart.data = chartData;
            monthlyVisitorTrendChart.update();

        } else {

            monthlyVisitorTrendChart = new Chart(canvas, {

                type: "bar",

                data: chartData,

                options: {

                    responsive: true,
                    maintainAspectRatio: false,

                    plugins: {

                        legend: {
                            position: "top"
                        }

                    },

                    scales: {

                        x: {
                            stacked: false
                        },

                        y: {

                            beginAtZero: true,

                            ticks: {
                                precision: 0
                            }

                        }

                    }

                }

            });

        }

    }


    // ==========================================
    // 9. PURPOSE OF VISIT CHART
    // ==========================================

    function loadPurposeOfVisit(purposeData) {

        const canvas = document.getElementById("purposeChart");

        const wrapper = document.getElementById("purposeChartWrapper");

        const chartContainer =
            document.getElementById("purposeChartContainer");

        if (!canvas || !wrapper || !chartContainer) {
            console.error("Purpose chart HTML elements not found");
            return;
        }

        const labels = purposeData.map(item => {
            return item.PurposeName &&
                item.PurposeName.trim() !== ""
                ? item.PurposeName.trim()
                : "Others";
        });
        const visitorCounts = purposeData.map(
            item => Number(item.TotalVisitors) || 0
        );

        if (purposeChart) {

            purposeChart.destroy();
            purposeChart = null;

        }

        if (labels.length === 0) {

            chartContainer.style.height = "280px";
            return;

        }

        chartContainer.style.height = "320px";

        wrapper.style.maxHeight = "420px";
        wrapper.style.overflowY = "auto";
        wrapper.style.overflowX = "hidden";

        purposeChart = new Chart(canvas, {

            type: "bar",

            data: {

                labels: labels,

                datasets: [{

                    label: "Number of Visitors",
                    data: visitorCounts,
                    backgroundColor: "#3478E5",
                    borderRadius: 6,
                    categoryPercentage: 0.65,
                    barPercentage: 0.75

                }]

            },

            options: {

                indexAxis: "x",
                responsive: true,
                maintainAspectRatio: false,

                plugins: {

                    legend: {
                        display: false
                    },

                    tooltip: {

                        callbacks: {

                            title: function (context) {

                                return labels[context[0].dataIndex];

                            },

                            label: function (context) {

                                return `Visitors: ${context.raw}`;

                            }

                        }

                    }

                },

                scales: {

                    x: {

                        ticks: {

                            autoSkip: false,
                            maxRotation: 45,
                            minRotation: 0,

                            font: {
                                size: 11
                            }

                        }

                    },

                    y: {

                        beginAtZero: true,

                        ticks: {
                            precision: 0
                        }

                    }

                }

            }

        });

    }


    // ==========================================
    // 10. VISITOR TYPE DISTRIBUTION
    // ==========================================

    function generateVisitorTypeColors(count) {

        const colors = [];

        for (let i = 0; i < count; i++) {

            const hue = (i * 137.508) % 360;

            colors.push(`hsl(${hue}, 68%, 52%)`);

        }

        return colors;
    }


    function loadVisitorTypeDistribution(data) {

        const canvas = document.getElementById("visitorTypeCanvas");

        if (!canvas) {
            console.error("visitorTypeCanvas element not found");
            return;
        }

        const labels = data.map(
            item => item.VisitorType
        );

        const values = data.map(
            item => Number(item.TotalVisitors) || 0
        );

        const colors = generateVisitorTypeColors(labels.length);

        if (visitorTypeChart) {

            visitorTypeChart.destroy();
            visitorTypeChart = null;

        }

        if (labels.length === 0) {

            const oldLegend = document.getElementById("visitorTypeLegend");

            if (oldLegend) {
                oldLegend.innerHTML = "";
            }

            return;
        }

        visitorTypeChart = new Chart(canvas, {

            type: "doughnut",

            data: {

                labels: labels,

                datasets: [{

                    data: values,

                    backgroundColor: colors,

                    borderColor: "#ffffff",
                    borderWidth: 2,
                    hoverOffset: 8

                }]

            },

            options: {

                responsive: true,
                maintainAspectRatio: false,
                cutout: "65%",

                plugins: {

                    legend: {
                        display: false
                    },

                    tooltip: {

                        callbacks: {

                            label: function (context) {

                                const total = context.dataset.data.reduce(
                                    (sum, value) => sum + value, 0
                                );

                                const count = context.raw;

                                const percentage = total > 0
                                    ? ((count / total) * 100).toFixed(2)
                                    : 0;

                                return `${context.label}: ${count} (${percentage}%)`;

                            }

                        }

                    }

                }

            }

        });

        createVisitorTypeLegend(labels, values, colors);

    }


    // ==========================================
    // 11. VISITOR TYPE CUSTOM LEGEND
    // ==========================================

    function createVisitorTypeLegend(labels, values, colors) {

        const canvas = document.getElementById("visitorTypeCanvas");

        if (!canvas) {
            return;
        }

        const chartContainer = canvas.parentElement;

        let legend = document.getElementById("visitorTypeLegend");

        if (!legend) {

            legend = document.createElement("div");

            legend.id = "visitorTypeLegend";

            chartContainer.appendChild(legend);

        }

        legend.innerHTML = "";

        legend.style.maxHeight = "280px";
        legend.style.overflowY = "auto";
        legend.style.padding = "8px";
        legend.style.minWidth = "140px";

        labels.forEach((label, index) => {

            const item = document.createElement("div");

            item.style.display = "flex";
            item.style.alignItems = "center";
            item.style.gap = "8px";
            item.style.marginBottom = "10px";
            item.style.fontSize = "12px";

            const colorBox = document.createElement("span");

            colorBox.style.width = "10px";
            colorBox.style.height = "10px";
            colorBox.style.minWidth = "10px";
            colorBox.style.borderRadius = "3px";
            colorBox.style.backgroundColor = colors[index];

            const text = document.createElement("span");

            text.textContent = `${label} (${values[index]})`;

            item.appendChild(colorBox);
            item.appendChild(text);

            legend.appendChild(item);

        });

    }


    // ==========================================
    // 12. RECENT VISITORS TABLE
    // ==========================================

    function loadRecentVisitors(visitors) {

        const tableBody = document.getElementById("recentVisitorTable");

        if (!tableBody) {
            console.error("recentVisitorTable element not found");
            return;
        }

        tableBody.innerHTML = "";

        if (!Array.isArray(visitors) || visitors.length === 0) {

            tableBody.innerHTML = `
                <tr>
                    <td colspan="4" class="text-center">
                        No recent visitors found
                    </td>
                </tr>
            `;

            return;
        }

        visitors.forEach(visitor => {

            const row = document.createElement("tr");

            const values = [
                visitor.visitor_name ?? "-",
                visitor.purpose_of_visit ?? "-",
                visitor.visitor_checkIn ?? "-",
                visitor.visitor_status ?? "-"
            ];

            values.forEach(value => {

                const cell = document.createElement("td");

                // textContent avoids inserting untrusted HTML
                cell.textContent = value;

                row.appendChild(cell);

            });

            tableBody.appendChild(row);

        });

    }


    // ==========================================
    // 13. LOAD DATE-FILTERED DATA
    // ==========================================

    function loadDateFilteredData(from, to) {

        loadCompleteDashboard(from, to);

    }


    // ==========================================
    // 14. APPLY MONTH-YEAR FILTER
    // ==========================================

    function applyMonthYearFilter() {

        if (!fromDate || !toDate) {
            return;
        }

        const from = fromDate.value;
        const to = toDate.value;

        if (from && to) {
            loadDateFilteredData(from, to);
        }

    }


    // ==========================================
    // 15. MONTH CHANGE
    // ==========================================

    if (monthFilter) {

        monthFilter.addEventListener("change", function () {

            setMonthYearDates();

            applyMonthYearFilter();

        });

    }


    // ==========================================
    // 16. YEAR CHANGE
    // ==========================================

    if (yearFilter) {

        yearFilter.addEventListener("change", function () {

            // Year change hone par All Months select hoga

            if (monthFilter) {
                monthFilter.value = "0";
            }

            setMonthYearDates();

            applyMonthYearFilter();

        });

    }


    // ==========================================
    // 17. CUSTOM DATE FILTER
    // ==========================================

    window.applyFilter = function () {

        if (!fromDate || !toDate) {
            return;
        }

        const from = fromDate.value;
        const to = toDate.value;

        if (!from || !to) {

            alert("Please select both From Date and To Date.");
            return;

        }

        if (from > to) {

            alert("From Date cannot be greater than To Date.");
            return;

        }

        loadDateFilteredData(from, to);

    };


    // ==========================================
    // 18. PAGE LOAD
    // ==========================================

    setMonthYearDates();

    applyMonthYearFilter();

});