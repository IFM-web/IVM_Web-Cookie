 function insertPostCourier() {
    var la = Validation();
    if (la != '') {
        alert(la);
        return;
    }
    $.ajax({
        url: '/InwardRegister/InsertPostCourier',
        type: 'POST',
        data: {
            Inward_no: $('#Inward_no').val(),
            Inward_date: $('#Inward_date').val(),
            Sender_name: $('#Sender_name').val(),
            Sender_address: $('#Sender_address').val(),
            Contents_short: $('#Contents_short').val(),
            Remarks: $('#Remarks').val(),
            Handover_to: $('#Handover_to').val(),
            Sign_of_concern_person: $('#Sign_of_concern_person').val()
        },
        success: function (response) {
            var data = JSON.parse(response);
            alert(data[0].Message);
            console.log(data);
        },
        error: function (xhr) {
            alert('Error inserting record: ' + xhr.responseText);
        }
    });
}

function updatePostCourier() {
    $.ajax({
        url: '/InwardRegister/UpdatePostCourier',
        type: 'POST',
        data: {
            Id: $('#Id').val(),
            Inward_no: $('#Inward_no').val(),
            Inward_date: $('#Inward_date').val(),
            Sender_name: $('#Sender_name').val(),
            Sender_address: $('#Sender_address').val(),
            Contents_short: $('#Contents_short').val(),
            Remarks: $('#Remarks').val(),
            Handover_to: $('#Handover_to').val(),
            Sign_of_concern_person: $('#Sign_of_concern_person').val()
        },
        success: function (response) {
            var data = JSON.parse(response);
            alert('Record updated successfully!');
            console.log(data);
        },
        error: function (xhr) {
            alert('Error updating record: ' + xhr.responseText);
        }
    });
}

