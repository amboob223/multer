const form = document.getElementById("myform");



//this is where we make the behavior for the form 
    form.addEventListener("submit", async(e)=>{
        e.preventDefault()//so it dosent reload all crazy
        try {
            //first we make an object for the data 
            // const data = {
            //     username:document.getElementById("username").value,
            //     phone:document.getElementById("phone").value
            //     //dont forget the value 
            //     //we got to see how we add file data and stuff here 
            // }


            const formData = new FormData();
            formData.append("username",document.getElementById("username").value);
            formData.append("phone",document.getElementById("phone").value);
            formData.append("pic", document.querySelector('input[name="pic"]').files[0]) // we use the form data objects so wee dont jhave to use content hesder etc and we do quesry selector from the DOM obkect and 

            //now we make the fetch stuff to send the json to the server on port 5000 
            const response = await fetch("http://localhost:5001/upload",{
                method:"POST",
                body:formData
            })//the response takes the fetch thing and an object
            const res = await response.json() //we are trying to see the response we sending to json 
            console.log(res)
        } catch (error) {
            console.error("error:",error)
        }
    })