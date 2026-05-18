let file=document.getElementById("myfiles");
let columns= document.querySelectorAll(".columns");
let arrImg=[]
// event handler on input file type
file.onchange=()=>{
//get all files in directory
for(const key in file.files){
if(file.files.hasOwnProperty(key)){
    const element=file.files[key];
    arrImg[key]=element;
    console.log(element);
    if (element.type=='image/jpeg' || element.type=='image/png')
    {
        let parent=minParent(columns);
        let img=createImg(elements.webkitRelativePath);
        parent_column.appendChild(img);
    }
}
}


function minParent(parentNode){
    let arr=[]
    parentNode.forEach((element,i) => {
        
        arr[i]=element.children.length;
    });
    let min=Math.min.apply(null,arr);
    for(let i=0;i<parentNode.length;i++)
    {
        if(parentNode[i].children.length==min)
        {
            return parentNode[i];
        }
    }
}
function createImage(imgsrc){
    let img=document.createElement("img");
    img.setAttribute("src",imgsrc);
    img.className="img"
    return img;
}
}