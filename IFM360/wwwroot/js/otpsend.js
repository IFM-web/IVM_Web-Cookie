//const SendOTP = async () => {

//    const EmailId = $("#EmailId").val();
//    const Password = $("#Password").val();
//    const VisitorMobile = $("#txtphoneno").val();
//    const otp_verification_flag = $("#otp_verification_flag").val();

//    //$("#Loader").show();
//    //$("#continueBtn").hide();

//    if (VisitorMobile.length == 10) {
//        if ($("#EmailId").val() == "") {
//            alert("Session Expired, Please Login Again !!");
//            window.location.reload();
//        }
//        if (otp_verification_flag == '0') {
//            const response = await fetch(`https://ifm360.in/ivmapi/api/FirstTimeVisitor/VisitorCheckoutStatus?emailID=${EmailId}&password=${Password}&MobileNo=${VisitorMobile}`);
//            const data = await response.json();
//            if (data[0].status == "Fail") {
//                alert(data[0].message);
//                //$("#Loader").hide(); // ✅ important
//                return;
//            }
//            else {
//                sessionStorage.setItem("mob", VisitorMobile);
//                //$("#Loader").hide(); // ✅ hide before redirect
//                window.location.href = localStorage.getItem("Url") + "/Admin/VisitorCheckin";

//            }
//        }
//        else {

//            const response = await fetch(`https://ifm360.in/ivmapi/api/FirstTimeVisitor/SendOTP?emailID=${EmailId}&password=${Password}&MobileNo=${VisitorMobile}`);
//            const data = await response.json();
//            if (data == "OTP Send Sucessfully !!") {
//                console.log(data);

//                VarifyModal();

//            }
//            else {
//                alert(data);
//            }
//        }            ;
//    } else {
//        alert("Mobile Number Must be 10 Digits")
//    }
//    //$("#Loader").hide();
//    //$("#continueBtn").show();

//}

const SendOTP = async () => {

    const EmailId = $("#EmailId").val();
    const Password = $("#Password").val();
    const VisitorMobile = $("#txtphoneno").val();
    const otp_verification_flag = $("#otp_verification_flag").val();
   

    if (VisitorMobile.length == 10) {
        if ($("#EmailId").val() == "") {
            alert("Session Expired, Please Login Again !!");
            window.location.reload();
        }

        // 🔥 COMMON STATUS CHECK (dono condition ke liye)
        const statusResponse = await fetch(`https://ifm360.in/ivmapi/api/FirstTimeVisitor/VisitorCheckoutStatus?emailID=${EmailId}&password=${Password}&MobileNo=${VisitorMobile}`);
        const statusData = await statusResponse.json();

        // ❌ Already check-in → stop
        if (statusData[0].status == "Fail") {
            alert(statusData[0].message);
                return;
            }

        if (otp_verification_flag == '0') {
            //$("#Loader").show();          
            //$("#continueBtn").hide(); 
                sessionStorage.setItem("mob", VisitorMobile);
           
                window.location.href = localStorage.getItem("Url") + "/Admin/VisitorCheckin";
            //$("#Loader").hide();      
            //$("#continueBtn").show();

            }
        }
        else {
            //$("#Loader").show();          
            //$("#continueBtn").hide(); 

            const response = await fetch(`https://ifm360.in/ivmapi/api/FirstTimeVisitor/SendOTP?emailID=${EmailId}&password=${Password}&MobileNo=${VisitorMobile}`);
            const data = await response.json();
            //$("#Loader").hide();      
            //$("#continueBtn").show();

            if (data == "OTP Send Sucessfully !!") {
                console.log(data);

                VarifyModal();

            }
            else {
                alert(data);
            }
        };
    } else {
        alert("Mobile Number Must be 10 Digits")
    }

}


function VarifyModal() {
    const modal = new bootstrap.Modal(document.getElementById('VarifyModal'));
    modal.show();

    startTimer(); // 👈 start countdown when modal opens
}

let timeLeft = 20;
let timerInterval;

function startTimer() {
    const timerText = document.getElementById("timerText");
    const resendBtn = document.getElementById("resendBtn");

    // clear previous timer if exists
    if (timerInterval) {
        clearInterval(timerInterval);
    }

    resendBtn.style.display = "none";
    timerText.style.display = "inline";

    timeLeft = 20;

    timerInterval = setInterval(() => {
        timerText.innerHTML = `Resend in 00:${timeLeft < 10 ? '0' + timeLeft : timeLeft}`;
        timeLeft--;

        if (timeLeft < 0) {
            clearInterval(timerInterval);
            timerText.style.display = "none";
            resendBtn.style.display = "inline";
        }
    }, 1000);
}

function VarifyModalClose() {
    const modalElement = document.getElementById('VarifyModal');
    const modal = bootstrap.Modal.getInstance(modalElement);
    if (modal) {
        modal.hide();
        $('#otp1').val('');
        $('#otp2').val('');
        $('#otp3').val('');
        $('#otp4').val('');
    }
}

//$("#txtphoneno1").on('input', function () {

//    const val = this.value.replace(/\D/g, "");


//    this.value = maskname(val);
//});
//const maskname = e => {

//    const val = e.value;
//    const real = $("#txtphoneno").val() || "";
//    const updated = val.length > real.length
//        ? real + val.slice(-1)
//        : real.slice(0, -1);
//    $("#txtphoneno").val(updated);
//    e.value = updated.replace(/\S+/g, w =>
//        w.length > 2 ? w[0] + "#".repeat(w.length - 2) + w.slice(-1) : w
//    );
//};

const varifyopt = async () => {
    let EmailId = $("#EmailId").val();
    let Password = $("#Password").val();
    let VisitorMobile = $("#txtphoneno").val();
    let opt = $("#otp1").val().trim() + $("#otp2").val().trim() + $("#otp3").val().trim() + $("#otp4").val().trim()
    if ($("#EmailId").val() == "") {
        alert("Session Expired, Please Login Again !!");
        window.location.reload();
    }
    const response = await fetch(`https://ifm360.in/ivmapi/api/FirstTimeVisitor/VerifyOTP?emailID=${EmailId}&password=${Password}&MobileNo=${VisitorMobile}&OTP=${opt.trim()}`);
    let data = await response.json();

    if (opt.length != 4) {
        alert("Enter Four Digits OTP !!");
        return;
    }

    if (data[0].status == "success") {
       
        VarifyModalClose();
        sessionStorage.setItem("mob", VisitorMobile);
        window.location.href = localStorage.getItem("Url")+"/Admin/VisitorCheckin";
      
    }
    else {
        alert(data[0].message)
    }


    console.log(data);

}


async function Resend() {
    $('#otp1').val('');
    $('#otp2').val('');
    $('#otp3').val('');
    $('#otp4').val('');
    const EmailId = $("#EmailId").val();
    const Password = $("#Password").val();
    const VisitorMobile = $("#txtphoneno").val();
    if ($("#EmailId").val() == "") {
        alert("Session Expired, Please Login Again !!");
        window.location.reload();
    }
    const response = await fetch(`https://ifm360.in/ivmapi/api/FirstTimeVisitor/ReSendOTP?emailID=${EmailId}&password=${Password}&MobileNo=${VisitorMobile}`);
    const data = await response.json();
    console.log(data);
    alert(data);
    startTimer();

}