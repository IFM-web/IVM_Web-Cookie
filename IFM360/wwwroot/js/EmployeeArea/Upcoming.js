document.addEventListener("DOMContentLoaded", function () {
    UpcomingDetails();
});



const UpcomingDetails = async () => {
    document.getElementById("loader").style.display = "flex";
    let Todate = new Date().toISOString().split("T")[0];
    let EmailId = $("#EmailId").val();
    let Password = $("#Password").val();
    await fetch(`https://ifm360.in/ivmapi/api/EmployeeModule/UpcomingVisitorList?EmployeeEmailID=${EmailId}&fromDate=${Todate}&toDate=${Todate}`).then(response => response.json())
        .then(data => {
            document.getElementById("loader").style.display = "none";
        let tr = "";
            let i = 1;
            console.log(data);
        for (var e of data) {
            tr += `
             <tr>
                        <td>${i++}</td>                        
                        <td>
                        ${e.VisitorPhoto==''?'':
                `<img src="data:image/png;base64,${e.VisitorPhoto}" class="rounded-circle" width="50" height="50" alt="visitor" onclick="showImageModal('data:image/png;base64,${e.VisitorPhoto}')">`}
                        </td>
                        <td class="fw-semibold text-uppercase">${e.visitor_name}</td>
                        <td>${e.visitor_phone == 'null' ? '' : e.visitor_phone}</td>
                        <td class="text-uppercase">${e.visitor_company}</td>
                        <td><span class="">${e.TypeOfVisitor}</span></td>
                        <td><span class="">${e.Temperature == 'null' ? '' : e.Temperature == 'undefined' ? '' : e.Temperature}</span></td>
                         <td><span class="">${e.purpose_of_visit == 'null' ? '' : e.purpose_of_visit == 'undefined' ? '' : e.purpose_of_visit}</span></td>
                          <td><span class="">${e.WhomToMeetName == 'null' ? '' : e.WhomToMeetName == 'undefined' ? '' : e.WhomToMeetName}</span></td>
                        <td><span class="">${e.card_id == 'null' ? '' : e.card_id == 'undefined' ? '' : e.card_id}</span></td>
                        <td><span class="">${e.LaptopSerialNo == 'null' ? '' : e.LaptopSerialNo == 'undefined' ? '' : e.LaptopSerialNo}</span></td>                       
                        <td><span class="">${e.VehicleNo == 'null' ? '' : e.VehicleNo == 'undefined' ? '' : e.VehicleNo}</span></td>                       
                        <td>${e.visitor_checkIn}</td>
                        <td><span class="badge ${e.visitor_status == "Accepted" ? 'bg-success' : e.visitor_status == "Wait" ? 'bg-warning':'bg-danger'}">${e.visitor_status}</span></td>
                        <td><span class="badge ${e.is_from_reception == 0 ? 'bg-success' : 'bg-danger'} ">${e.is_from_reception == 0 ? 'Yes' : 'No'}</span></td>
                        ${
                e.visitor_status == "Wait" && e.visitor_checkOut=="" ?  `<td>
                        <button class="btn btn-success btn-sm px-3" onclick = "Accept('${e.visitor_id}')"> Accept</button>
                        </td>
                        <td>
                            <button class="btn btn-danger btn-sm px-3" onclick="Reject('${e.visitor_id}')"  >Reject</button>
                        </td>
                        <td>
                            <button class="btn btn-danger btn-sm px-3 "  onclick="checkOut('${e.visitor_id}')"  >CheckOut</button>
                        </td>`: `<td></td>` 
                        }
                        
                    </tr>

            `;
            
        }
        document.getElementById("content").innerHTML = "";
        document.getElementById("content").innerHTML+=tr;
    })
        .catch(error => {
            console.error("Error:", error);
            document.getElementById("loader").style.display = "none";

        });
}


const Accept = async (Id) => {
    await fetch(`https://ifm360.in/ivmapi/api/EmployeeModule/AcceptVisitor?visitorID=${Id}`).then(response => response.json())
        .then(data => {
            alert(data[0].Message);
            UpcomingDetails();
        }).catch(data => {
            console.log(data);
        });
}

const Reject = async (Id) => {
    await fetch(`https://ifm360.in/ivmapi/api/EmployeeModule/RejectVisitor?visitorID=${Id}`).then(response => response.json())
        .then(data => {
            alert(data[0].Message);
            UpcomingDetails();
        }).catch(data => {
            console.log(data);
        });
}

const checkOut = async (visitorid) => {
    const response = await fetch(`https://ifm360.in/ivmapi/api/VisitorDashboard/VisitorCheckout?emailID=ifmrecp%40gmail.com&password=Admin%40123&Visitorid=${visitorid}`);
    const data = await response.json();
    if (data[0].status == 'success') {
      
        alert(data[0].message)
        UpcomingDetails();
    }
}

function showImageModal(imageUrl) {
    document.getElementById('modalImage').src = imageUrl;
    var modal = new bootstrap.Modal(document.getElementById('imageModal'));
    modal.show();
}

setInterval(UpcomingDetails, 60000)