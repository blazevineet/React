function conatiner(ReactElement, renderElement){
    const DocumentElement = document.createElement(ReactElement.type);
    DocumentElement.innerHTML = ReactElement.children;
    // DocumentElement.setAttribute('href',ReactElement.props.href);
    // DocumentElement.setAttribute('target',ReactElement.props.target);/
    for(let key in ReactElement.props){
        DocumentElement.setAttribute(key,ReactElement.props[key]);
    renderElement.appendChild(DocumentElement);} 
}


const ReactElemnt={
    type:'a',
    props:{
        href:'https://www.google.com',
        target:'_blank'
    } ,
    children:'Google'  
}
const renderElement = document.getElementById('root');
conatiner(ReactElemnt, renderElement);
