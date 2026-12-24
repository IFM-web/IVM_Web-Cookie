//$(document).ready(() => {
//    $('#startDate').val(new Date(Date.now()).toISOString().split('T')[0])
//    $('#endDate').val(new Date(Date.now()).toISOString().split('T')[0])
//    VisitorHistoryList();
//})
//let historyPdfData = [];
//const LIVE_URL = "https://ifm360.in/IVMCore";  // end mein / mat lagana
//const VisitorHistoryList = async () => {
//    historyPdfData = [];
//    document.getElementById("Printdiv").innerHTML = "";
//    const startDate = $('#startDate').val()

//    const endDate = $('#endDate').val();
//    document.getElementById("loader").style.display = "flex";


//    try {
//        const response = await fetch(localStorage.getItem("Url") + `/AdminArea/GetAppSettingAdmin`);
//        const data1 = await response.json();
//        const data = JSON.parse(data1);
//        //console.log(data);
//        const response2 = await fetch(localStorage.getItem("Url") + `/AdminArea/GetVisitorHistoryList?Sdate=${startDate}&&Edate=${endDate}`);
//        const data22 = await response2.json();
//        const data2 = JSON.parse(data22);
//        //console.log(data2)
//        if (data2.length == 0) {
//            document.getElementById("loader").style.display = "none";
//            alert("Data Not Found !!");

//            return;
//        }
//        const flgs = data[0];
//        document.getElementById("loader").style.display = "none";
//        const newArr = data2.map((e, i) => ({
//            SrNo: i + 1,
//            ["Visitor ID"]: `<img width="50px"  height="50px" src="data:image/png;base64,${e.VisitorId}" onclick="showImageModal('data:image/png;base64,${e.VisitorId}')">`,
//            ["Picture"]: `<img width="50px" height="50px" src="data:image/png;base64,${e.VisitorPhoto}" onclick="showImageModal('data:image/png;base64,${e.VisitorPhoto}')" >`,

//            ...(flgs.name_flag == 1 && { ["Guest Name"]: flgs.Masking_Flag == 1 ? masknameany(e.visitor_name) : e.visitor_name }),

//            ...(flgs.mobile_no_flag == 1 && { ["Guest Phone"]: flgs.Masking_Flag == 1 ? masknameany(e.visitor_phone) : e.visitor_phone }),
//            ...(flgs.isCompanyAllowed == 1 && {
//                ["Guest Company"]: e.visitor_company
//            }),
//            //...(flgs.purpose_flag == 1 && { ["Purpose Of Visit"]: e.Purpose }),
//            ...(flgs.Type_Of_Visitor_Flag == 1 && { ["Type Of Visitor"]: e.TypeOfVisitor }),
//            ["Host Name"]: e.WhomToMeetName,
//            ["Host Phone"]: e.Mobile,

//            ...(flgs.isCardAllowed == 1 && { ["Card No"]: e.card_id, }),
//            ...(flgs.Temperature == 1 && { Temperature: e.Temperature })
//            ,
//            ["Check In Time"]: e.visitor_checkIn,
//            ["Check Out Time"]: e.visitor_checkOut,

//            ...(flgs.Vehicle_Flag == 1 && { ["Vehicle No"]: e.VehicleNo }),
//            Invited: e.is_from_reception == 0 ? 'Yes' : 'No',
//            Status: e.visitor_status,





//            ...(flgs.laptop_flag == 1 && { ["Laptop Serial No"]: e.LaptopSerialNo }),

//        }));
//        const pdfData = data2.map((e, i) => ({
//            visitor_id: e.visitor_id,
//            ...newArr[i]
//        }));
//        //console.log(newArr)
//        historyPdfData = pdfData;

//        CreateTableFromArray2(newArr, "Printdiv")
//    }
//    catch (data) {
//        document.getElementById("loader").style.display = "none";
//    }
//}




//function CreateTableFromArray2(arrItems, divid) {

//    let col = [];

//    if (arrItems.length > 0) {

//        $("#ExportExcelFile").removeClass('d-none');

//    }

//    // 1. Extract all unique keys

//    for (let i = 0; i < arrItems.length; i++) {

//        for (let key in arrItems[i]) {

//            if (col.indexOf(key) === -1) {

//                col.push(key);

//            }

//        }

//    }

//    // 2. Detect which columns are completely null or empty (for hiding)

//    let hiddenColumns = ['Edit', 'Delete', 'Action'].filter(colName => {

//        return arrItems.every(item => !item[colName] || item[colName].toString().trim() === '');

//    });

//    // 3. Create table

//    let table = document.createElement("table");

//    table.setAttribute('id', 'data-table');

//    table.setAttribute('class', 'table table-bordered-hover');

//    // 4. Table header

//    let tr = table.insertRow(-1);

//    for (let i = 0; i < col.length; i++) {

//        let th = document.createElement('th');

//        th.innerHTML = col[i];

//        let shouldHide = col[i].includes("Hid_") || hiddenColumns.includes(col[i]);

//        th.setAttribute('style',

//            'font:18px Calibri;' +

//            'border-collapse: collapse; font-weight:bold;' +

//            ' background-color: #1E3A5F;  color:white;' +

//            'padding: 2px 3px; text-align: center;' +

//            'display:' + (shouldHide ? 'none' : '') + ';'

//        );

//        tr.appendChild(th);

//    }

//    // 5. Table body rows

//    for (let z = 0; z < arrItems.length; z++) {

//        tr = table.insertRow(-1);

//        for (let j = 0; j < col.length; j++) {

//            let tabCell = tr.insertCell(-1);

//            let shouldHide = col[j].includes("Hid_") || hiddenColumns.includes(col[j]);

//            let cellValue = arrItems[z][col[j]];

//            let baseBgColor = z % 2 === 0 ? "#ffffff" : "#f2f2f2"; // alternate row colors

//            let cellStyle =

//                'font:18px Calibri;' +

//                'border-collapse: collapse; ' +

//                'padding: 2px 3px; text-align: center;' +

//                'display:' + (shouldHide ? 'none' : '') + ';' +

//                'background-color: ' + baseBgColor + ';';

//            if (col[j] === "Check In Time") {

//                cellStyle += " min-width: 180px;";

//            }

//            // Special styling for Invited and Status

//            if (col[j] === "Invited") {

//                if (cellValue === "Yes") {

//                    cellValue = `<span class="badge bg-success">Yes</span>`;

//                } else if (cellValue === "No") {

//                    cellValue = `<span class="badge bg-danger">No</span>`;

//                }

//            }

//            if (col[j] === "Status") {

//                if (cellValue.toLowerCase() === "accepted") {

//                    cellValue = `<span class="badge bg-success">Accepted</span>`;

//                } else if (cellValue.toLowerCase() === "rejected") {

//                    cellValue = `<span class="badge bg-danger">Rejected</span>`;

//                } else if (cellValue.toLowerCase() === "wait") {

//                    cellValue = `<span class="badge bg-warning text-dark">Wait</span>`;

//                }

//            }

//            tabCell.innerHTML = cellValue;

//            tabCell.setAttribute('style', cellStyle);

//        }

//    }

//    let container = document.getElementById(divid);

//    container.innerHTML = '';

//    container.appendChild(table);

//}


//const checkOut = async (visitorid) => {
//    const response = await fetch(localStorage.getItem("Url") + `/AdminArea/Checkout?Id=${visitorid}`);
//    const data1 = await response.json();
//    var data = JSON.parse(data1);
//    if (data[0].status == 'success') {
//        DashboardList();
//        alert(data[0].message)
//    }
//}

//const Printpass = async (visitorid) => {
//    const response = await fetch(`https://ifm360.in/ivmapi/api/VisitorDashboard/GetPassDetails?VisitorID=${visitorid}`);
//    const data = await response.json();
//    // console.log(data);
//    if (data[0].MessageID == '1') {
//        // console.log(data)
//        var dataobj = {
//            VisitorName: data[0].visitor_name,
//            VisitorCompany: data[0].visitor_company,
//            Phone: data[0].visitor_phone,
//            HostName: data[0].WhomToMeetName,
//            LaptopSNo: data[0].LaptopSerialNo,
//            VehicleNo: data[0].VehicleNo,
//            Remarks: data[0].visitor_devices_list,
//            VisitorPhotoImageBase64: data[0].VisitorPhoto,
//            Issudate: data[0].visitor_checkIn


//        };
//        let formJSON = JSON.stringify(dataobj);
//        sessionStorage.removeItem("Userdata");
//        sessionStorage.removeItem("mob");
//        sessionStorage.setItem("Userdata", formJSON);
//        window.location.href = localStorage.getItem("Url") + "/Admin/PrintPass"
//    }
//}


//$('#filterInput').on('keyup', function () {
//    let filter = $(this).val().toUpperCase();


//    $('#data-table tbody tr').each(function (index) {
//        if (index === 0) return;

//        let row = $(this);
//        let match = false;

//        // Check each cell in the row
//        row.find('td').each(function () {
//            if ($(this).text().toUpperCase().indexOf(filter) > -1) {
//                match = true;
//                return false;
//            }
//            else {
//                row.add('<tr><td>Not Found</td></tr>')
//            }
//        });


//        row.toggle(match);
//    });
//});

//function Refresh() {
//    DashboardList();
//}
////setInterval(DashboardList, 10000)


//function showImageModal(imageUrl) {
//    document.getElementById('modalImage').src = imageUrl;
//    var modal = new bootstrap.Modal(document.getElementById('imageModal'));
//    modal.show();
//}


//$('#filterInput').on('keyup', function () {
//    let filter = $(this).val().toUpperCase();


//    $('#data-table tbody tr').each(function (index) {
//        if (index === 0) return;

//        let row = $(this);
//        let match = false;

//        // Check each cell in the row
//        row.find('td').each(function () {
//            if ($(this).text().toUpperCase().indexOf(filter) > -1) {
//                match = true;
//                return false;
//            }
//            else {
//                row.add('<tr><td>Not Found</td></tr>')
//            }
//        });


//        row.toggle(match);
//    });
//});


//// PDF ke liye chhoti thumbnail (file size kam rahega)
//function makeThumb(html) {
//    return new Promise(resolve => {
//        const match = String(html).match(/src="([^"]+)"/);
//        if (!match) return resolve(null);
//        const img = new Image();
//        img.onload = () => {
//            const canvas = document.createElement("canvas");
//            canvas.width = canvas.height = 150;
//            const ctx = canvas.getContext("2d");
//            ctx.fillStyle = "#fff";
//            ctx.fillRect(0, 0, 150, 150);
//            ctx.drawImage(img, 0, 0, 150, 150);
//            resolve(canvas.toDataURL("image/jpeg", 0.8));
//        };
//        img.onerror = () => resolve(null);
//        img.src = match[1];
//    });
//}

//async function GenerateVisitorHistoryPDF() {
//    const data = historyPdfData;
//    if (!data.length) {
//        alert("Data Not Found !!");
//        return;
//    }

//    const imageTypes = { "Visitor ID": "VisitorId", "Picture": "VisitorPhoto" };
//    const columns = Object.keys(data[0]).filter(k => k !== "visitor_id");

//    const thumbs = await Promise.all(data.map(async row => ({
//        "Visitor ID": await makeThumb(row["Visitor ID"]),
//        "Picture": await makeThumb(row["Picture"])
//    })));

//    const { jsPDF } = window.jspdf;
//    const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a3" });
//    const startDate = $('#startDate').val();
//    const endDate = $('#endDate').val();

//    doc.setFontSize(16);
//    doc.text("Visitor History Report", 14, 15);
//    doc.setFontSize(10);
//    doc.text(`From Date: ${startDate}    To Date: ${endDate}`, 14, 23);

//    doc.autoTable({
//        head: [columns],
//        body: data.map(row => columns.map(k => k in imageTypes ? "" : (row[k] ?? ""))),
//        startY: 30,
//        theme: "grid",
//        styles: { fontSize: 7, cellPadding: 2, overflow: "linebreak", valign: "middle" },
//        headStyles: { fillColor: [52, 120, 229], textColor: 255, fontStyle: "bold" },
//        columnStyles: { 1: { cellWidth: 22 }, 2: { cellWidth: 22 } },
//        rowPageBreak: "avoid",
//        didParseCell: h => {
//            if (h.section === "body") h.cell.styles.minCellHeight = 20;
//        },
//        didDrawCell: h => {
//            if (h.section !== "body") return;
//            const column = columns[h.column.index];
//            if (!(column in imageTypes)) return;

//            const thumb = thumbs[h.row.index][column];
//            if (!thumb) return;

//            const x = h.cell.x + 2, y = h.cell.y + 2;
//            doc.addImage(thumb, "JPEG", x, y, 17, 16);

//            const path = localStorage.getItem("Url") +
//                `/AdminArea/GetVisitorHistoryImage?visitorId=${data[h.row.index].visitor_id}&imageType=${imageTypes[column]}`;
//            doc.link(x, y, 17, 16, { url: new URL(path, window.location.origin).href });
//        },
//        horizontalPageBreak: true,
//        horizontalPageBreakRepeat: 0
//    });

//    doc.save(`VisitorHistory_${startDate}_${endDate}.pdf`);
//}


$(document).ready(() => {
    $('#startDate').val(new Date(Date.now()).toISOString().split('T')[0])
    $('#endDate').val(new Date(Date.now()).toISOString().split('T')[0])
    VisitorHistoryList();
})
let historyPdfData = [];
const VisitorHistoryList = async () => {
    historyPdfData = [];
    document.getElementById("Printdiv").innerHTML = "";
    const startDate = $('#startDate').val()

    const endDate = $('#endDate').val();
    document.getElementById("loader").style.display = "flex";


    try {
        const response = await fetch(localStorage.getItem("Url") + `/AdminArea/GetAppSettingAdmin`);
        const data1 = await response.json();
        const data = JSON.parse(data1);
        //console.log(data);
        const response2 = await fetch(localStorage.getItem("Url") + `/AdminArea/GetVisitorHistoryList?Sdate=${startDate}&&Edate=${endDate}`);
        const data22 = await response2.json();
        const data2 = JSON.parse(data22);
        //console.log(data2)
        if (data2.length == 0) {
            document.getElementById("loader").style.display = "none";
            alert("Data Not Found !!");

            return;
        }
        const flgs = data[0];
        document.getElementById("loader").style.display = "none";
        const newArr = data2.map((e, i) => ({
            SrNo: i + 1,
            ["Visitor ID"]: `<img width="50px"  height="50px" src="data:image/png;base64,${e.VisitorId}" onclick="showImageModal('data:image/png;base64,${e.VisitorId}')">`,
            ["Picture"]: `<img width="50px" height="50px" src="data:image/png;base64,${e.VisitorPhoto}" onclick="showImageModal('data:image/png;base64,${e.VisitorPhoto}')" >`,

            ...(flgs.name_flag == 1 && { ["Guest Name"]: flgs.Masking_Flag == 1 ? masknameany(e.visitor_name) : e.visitor_name }),

            ...(flgs.mobile_no_flag == 1 && { ["Guest Phone"]: flgs.Masking_Flag == 1 ? masknameany(e.visitor_phone) : e.visitor_phone }),
            ...(flgs.isCompanyAllowed == 1 && {
                ["Guest Company"]: e.visitor_company
            }),
            //...(flgs.purpose_flag == 1 && { ["Purpose Of Visit"]: e.Purpose }),
            ...(flgs.Type_Of_Visitor_Flag == 1 && { ["Type Of Visitor"]: e.TypeOfVisitor }),
            ["Host Name"]: e.WhomToMeetName,
            ["Host Phone"]: e.Mobile,

            ...(flgs.isCardAllowed == 1 && { ["Card No"]: e.card_id, }),
            ...(flgs.Temperature == 1 && { Temperature: e.Temperature })
            ,
            ["Check In Time"]: e.visitor_checkIn,
            ["Check Out Time"]: e.visitor_checkOut,

            ...(flgs.Vehicle_Flag == 1 && { ["Vehicle No"]: e.VehicleNo }),
            Invited: e.is_from_reception == 0 ? 'Yes' : 'No',
            Status: e.visitor_status,





            ...(flgs.laptop_flag == 1 && { ["Laptop Serial No"]: e.LaptopSerialNo }),

        }));
        const pdfData = data2.map((e, i) => ({
            visitor_id: e.visitor_id,
            ...newArr[i]
        }));
        //console.log(newArr)
        historyPdfData = pdfData;

        CreateTableFromArray2(newArr, "Printdiv")
    }
    catch (data) {
        document.getElementById("loader").style.display = "none";
    }
}




function CreateTableFromArray2(arrItems, divid) {

    let col = [];

    if (arrItems.length > 0) {

        $("#ExportExcelFile").removeClass('d-none');

    }

    // 1. Extract all unique keys

    for (let i = 0; i < arrItems.length; i++) {

        for (let key in arrItems[i]) {

            if (col.indexOf(key) === -1) {

                col.push(key);

            }

        }

    }

    // 2. Detect which columns are completely null or empty (for hiding)

    let hiddenColumns = ['Edit', 'Delete', 'Action'].filter(colName => {

        return arrItems.every(item => !item[colName] || item[colName].toString().trim() === '');

    });

    // 3. Create table

    let table = document.createElement("table");

    table.setAttribute('id', 'data-table');

    table.setAttribute('class', 'table table-bordered-hover');

    // 4. Table header

    let tr = table.insertRow(-1);

    for (let i = 0; i < col.length; i++) {

        let th = document.createElement('th');

        th.innerHTML = col[i];

        let shouldHide = col[i].includes("Hid_") || hiddenColumns.includes(col[i]);

        th.setAttribute('style',

            'font:18px Calibri;' +

            'border-collapse: collapse; font-weight:bold;' +

            ' background-color: #1E3A5F;  color:white;' +

            'padding: 2px 3px; text-align: center;' +

            'display:' + (shouldHide ? 'none' : '') + ';'

        );

        tr.appendChild(th);

    }

    // 5. Table body rows

    for (let z = 0; z < arrItems.length; z++) {

        tr = table.insertRow(-1);

        for (let j = 0; j < col.length; j++) {

            let tabCell = tr.insertCell(-1);

            let shouldHide = col[j].includes("Hid_") || hiddenColumns.includes(col[j]);

            let cellValue = arrItems[z][col[j]];

            let baseBgColor = z % 2 === 0 ? "#ffffff" : "#f2f2f2"; // alternate row colors

            let cellStyle =

                'font:18px Calibri;' +

                'border-collapse: collapse; ' +

                'padding: 2px 3px; text-align: center;' +

                'display:' + (shouldHide ? 'none' : '') + ';' +

                'background-color: ' + baseBgColor + ';';

            if (col[j] === "Check In Time") {

                cellStyle += " min-width: 180px;";

            }

            // Special styling for Invited and Status

            if (col[j] === "Invited") {

                if (cellValue === "Yes") {

                    cellValue = `<span class="badge bg-success">Yes</span>`;

                } else if (cellValue === "No") {

                    cellValue = `<span class="badge bg-danger">No</span>`;

                }

            }

            if (col[j] === "Status") {

                if (cellValue.toLowerCase() === "accepted") {

                    cellValue = `<span class="badge bg-success">Accepted</span>`;

                } else if (cellValue.toLowerCase() === "rejected") {

                    cellValue = `<span class="badge bg-danger">Rejected</span>`;

                } else if (cellValue.toLowerCase() === "wait") {

                    cellValue = `<span class="badge bg-warning text-dark">Wait</span>`;

                }

            }

            tabCell.innerHTML = cellValue;

            tabCell.setAttribute('style', cellStyle);

        }

    }

    let container = document.getElementById(divid);

    container.innerHTML = '';

    container.appendChild(table);

}


const checkOut = async (visitorid) => {
    const response = await fetch(localStorage.getItem("Url") + `/AdminArea/Checkout?Id=${visitorid}`);
    const data1 = await response.json();
    var data = JSON.parse(data1);
    if (data[0].status == 'success') {
        DashboardList();
        alert(data[0].message)
    }
}

const Printpass = async (visitorid) => {
    const response = await fetch(`https://ifm360.in/ivmapi/api/VisitorDashboard/GetPassDetails?VisitorID=${visitorid}`);
    const data = await response.json();
    // console.log(data);
    if (data[0].MessageID == '1') {
        // console.log(data)
        var dataobj = {
            VisitorName: data[0].visitor_name,
            VisitorCompany: data[0].visitor_company,
            Phone: data[0].visitor_phone,
            HostName: data[0].WhomToMeetName,
            LaptopSNo: data[0].LaptopSerialNo,
            VehicleNo: data[0].VehicleNo,
            Remarks: data[0].visitor_devices_list,
            VisitorPhotoImageBase64: data[0].VisitorPhoto,
            Issudate: data[0].visitor_checkIn


        };
        let formJSON = JSON.stringify(dataobj);
        sessionStorage.removeItem("Userdata");
        sessionStorage.removeItem("mob");
        sessionStorage.setItem("Userdata", formJSON);
        window.location.href = localStorage.getItem("Url") + "/Admin/PrintPass"
    }
}


$('#filterInput').on('keyup', function () {
    let filter = $(this).val().toUpperCase();


    $('#data-table tbody tr').each(function (index) {
        if (index === 0) return;

        let row = $(this);
        let match = false;

        // Check each cell in the row
        row.find('td').each(function () {
            if ($(this).text().toUpperCase().indexOf(filter) > -1) {
                match = true;
                return false;
            }
            else {
                row.add('<tr><td>Not Found</td></tr>')
            }
        });


        row.toggle(match);
    });
});

function Refresh() {
    DashboardList();
}
//setInterval(DashboardList, 10000)


function showImageModal(imageUrl) {
    document.getElementById('modalImage').src = imageUrl;
    var modal = new bootstrap.Modal(document.getElementById('imageModal'));
    modal.show();
}


$('#filterInput').on('keyup', function () {
    let filter = $(this).val().toUpperCase();


    $('#data-table tbody tr').each(function (index) {
        if (index === 0) return;

        let row = $(this);
        let match = false;

        // Check each cell in the row
        row.find('td').each(function () {
            if ($(this).text().toUpperCase().indexOf(filter) > -1) {
                match = true;
                return false;
            }
            else {
                row.add('<tr><td>Not Found</td></tr>')
            }
        });


        row.toggle(match);
    });
});


// PDF ke andar chhoti thumbnail (file size kam rehta hai)
function makeThumb(html) {
    return new Promise(resolve => {
        const match = String(html).match(/src="([^"]+)"/);
        if (!match) return resolve(null);

        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement("canvas");
            canvas.width = canvas.height = 150;
            const ctx = canvas.getContext("2d");
            ctx.fillStyle = "#fff";
            ctx.fillRect(0, 0, 150, 150);
            ctx.drawImage(img, 0, 0, 150, 150);
            resolve(canvas.toDataURL("image/jpeg", 0.8));
        };
        img.onerror = () => resolve(null); // khali ya kharab image
        img.src = match[1];
    });
}

// Server se har visitor ke secure links (7 din valid)
async function getImageLinks(visitorIds) {
    const response = await fetch(localStorage.getItem("Url") + "/AdminArea/CreateVisitorImageLinks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(visitorIds)
    });
    if (response.status === 401) throw new Error("Please login again.");
    if (!response.ok) throw new Error("Image links nahi ban paye (" + response.status + ")");

    const list = JSON.parse(await response.json());
    return new Map(list.map(x => [x.VisitorId, x]));
}

async function GenerateVisitorHistoryPDF() {
    const data = historyPdfData;
    if (!data.length) {
        alert("Data Not Found !!");
        return;
    }

    const loader = document.getElementById("loader");
    loader.style.display = "flex";

    try {
        const linkKeys = { "Visitor ID": "IdLink", "Picture": "PhotoLink" };
        const columns = Object.keys(data[0]).filter(k => k !== "visitor_id");

        const links = await getImageLinks(data.map(row => row.visitor_id));
        const thumbs = await Promise.all(data.map(async row => ({
            "Visitor ID": await makeThumb(row["Visitor ID"]),
            "Picture": await makeThumb(row["Picture"])
        })));

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a3" });
        const startDate = $('#startDate').val();
        const endDate = $('#endDate').val();

        doc.setFontSize(16);
        doc.text("Visitor History Report", 14, 15);
        doc.setFontSize(10);
        doc.text(`From Date: ${startDate}    To Date: ${endDate}`, 14, 23);

        doc.autoTable({
            head: [columns],
            body: data.map(row => columns.map(k => k in linkKeys ? "" : (row[k] ?? ""))),
            startY: 30,
            theme: "grid",
            styles: { fontSize: 7, cellPadding: 2, overflow: "linebreak", valign: "middle" },
            headStyles: { fillColor: [52, 120, 229], textColor: 255, fontStyle: "bold" },
            columnStyles: { 1: { cellWidth: 22 }, 2: { cellWidth: 22 } },
            rowPageBreak: "avoid",
            didParseCell: h => {
                if (h.section === "body") h.cell.styles.minCellHeight = 20;
            },
            didDrawCell: h => {
                if (h.section !== "body") return;
                const column = columns[h.column.index];
                if (!(column in linkKeys)) return;

                const thumb = thumbs[h.row.index][column];
                if (!thumb) return;

                const x = h.cell.x + 2, y = h.cell.y + 2;
                doc.addImage(thumb, "JPEG", x, y, 17, 16);

                const link = links.get(data[h.row.index].visitor_id);
                if (link) doc.link(x, y, 17, 16, { url: link[linkKeys[column]] });
            },
            horizontalPageBreak: true,
            horizontalPageBreakRepeat: 0
        });

        doc.save(`VisitorHistory_${startDate}_${endDate}.pdf`);
    }
    catch (error) {
        console.error(error);
        alert(error.message);
    }
    finally {
        loader.style.display = "none";
    }
}