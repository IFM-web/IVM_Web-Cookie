$(document).ready(() => {
    loadPostCourierList();
})
function loadPostCourierList() {
    $.ajax({
        url: '/InwardRegister/SelectPostCourier',
        type: 'GET',
        success: function (response) {
            var data = JSON.parse(response);
        
            renderTable(data);
            
        },
        error: function (xhr) {
            alert('Error fetching records: ' + xhr.responseText);
        }
    });
}

function renderTable(data) {
    let tbody = $("#tableBody");
    tbody.empty(); // clear old rows

    $.each(data, function (index, item) {
        let row = `
        <tr>
          <td>${item.Inward_no}</td>
          <td>${new Date(item.Inward_date).toLocaleDateString()}</td>
          <td>${item.Sender_name}</td>
          <td>${item.Sender_address}</td>
          <td>${item.Contents_short}</td>
          <td>${item.Remarks}</td>
          <td>${item.Handover_to || ''}</td>
          <td>${item.Sign_of_concern_person || ''}</td>
          <td>
            <button  class='btn btn-primary' onclick="editRecord(${item.Id})">Edit</button>
            <button class='btn btn-danger' onclick="deletePostCourier(${item.Id})">Delete</button>
          </td>
        </tr>`;
        tbody.append(row);
    });
}

function deletePostCourier(id) {
    $.ajax({
        url: '/InwardRegister/DeletePostCourier',
        type: 'POST',
        data: { Id: id },
        success: function (response) {
            var data = JSON.parse(response);
            alert(data[0].Message);
            loadPostCourierList();
        },
        error: function (xhr) {
            alert('Error deleting record: ' + xhr.responseText);
        }
    });
}
