function previewImage(){

let file=document.getElementById("imageFile").files[0];

if(!file){async function showResizedImage(file) {

    document.getElementById("resizedCard").style.display = "block";

    const resizedImageURL =
        "https://resized-images-tanisha.s3.ap-south-1.amazonaws.com/" +
        file.name;

    const resized = document.getElementById("resizePreview");

    // Small delay so that Lambda gets time to upload
    await new Promise(resolve => setTimeout(resolve, 3000));

    resized.src = resizedImageURL;
    resized.style.display = "block";

    // Get resized image metadata
    const resizedImage = new Image();

    resizedImage.onload = async function () {

        // Width and Height
        document.getElementById("newWidth").innerHTML =
            "Width : " + resizedImage.width + " px";

        document.getElementById("newHeight").innerHTML =
            "Height : " + resizedImage.height + " px";


        // Get resized image size
        const response = await fetch(resizedImageURL);
        const blob = await response.blob();

        const resizedSizeKB = (blob.size / 1024).toFixed(2);

        document.getElementById("newSize").innerHTML =
            "Size : " + resizedSizeKB + " KB";


        // Original Size
        const originalSizeKB =
            (file.size / 1024);


        // Storage Saved
        const saved =
            (originalSizeKB - resizedSizeKB).toFixed(2);

        document.getElementById("saved").innerHTML =
            "Storage Saved : " + saved + " KB";


        // Reduction Percentage
        const reduction =
            ((saved / originalSizeKB) * 100).toFixed(2);

        document.getElementById("reduction").innerHTML =
            "Reduction : " + reduction + " %";


        // Processing Time
        document.getElementById("processingTime").innerHTML =
            "Processing Time : 3 sec";


        // Show Download Button
        document.querySelector(".download-btn").style.display =
            "block";

    };

    resizedImage.src = resizedImageURL;

}

alert("Please Select Image");
return;

}


const preview=document.getElementById("preview");

preview.src=URL.createObjectURL(file);
preview.style.display="block";


document.getElementById("fileName").innerHTML=
"File Name : "+file.name;


let image=new Image();

image.onload=function(){


document.getElementById("width").innerHTML=
"Width : "+image.width+" px";


document.getElementById("height").innerHTML=
"Height : "+image.height+" px";


document.getElementById("size").innerHTML=
"Size : "+(file.size/1024).toFixed(2)+" KB";


}


image.src=URL.createObjectURL(file);


// Processing Animation


let loader=document.getElementById("loader");

loader.style.display="block";


document.querySelector(".status").innerHTML=
"Uploading Image To Amazon S3...";


setTimeout(()=>{

document.querySelector(".status").innerHTML=
"AWS Lambda Triggered...";

},1000);


setTimeout(()=>{

document.querySelector(".status").innerHTML=
"Resizing Image...";

},2000);


setTimeout(()=>{


document.querySelector(".status").innerHTML=
"Image Resized Successfully.";

loader.style.display="none";

showResizedImage(file);


},3000);

}



function showResizedImage(file){


document.getElementById("resizedCard").style.display="block";


let resized=document.getElementById("resizePreview");


resized.src=URL.createObjectURL(file);

resized.style.display="block";



// Replace these values with actual Lambda values


document.getElementById("newWidth").innerHTML=
"Width : 200 px";


document.getElementById("newHeight").innerHTML=
"Height : 200 px";


document.getElementById("newSize").innerHTML=
"Size : 45 KB";


document.getElementById("saved").innerHTML=
"Storage Saved : 305 KB";


document.getElementById("reduction").innerHTML=
"Reduction : 87 %";


document.getElementById("processingTime").innerHTML=
"Processing Time : 3 sec";


document.querySelector(".download-btn").style.display=
"block";


}



function downloadImage(){


let image=document.getElementById("resizePreview");


let link=document.createElement("a");


link.href=image.src;

link.download="resized-image.jpg";


link.click();

}