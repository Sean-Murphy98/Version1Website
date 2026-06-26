let blogForm = document.getElementById('userInfoForm')
blogForm.addEventListener('submit', () =>{
    event.preventDefault()
    console.log("Hello")
    let contentDiv = document.getElementById('blogContent');
    const topOfBlog = contentDiv.children[0];
    console.log(contentDiv)
    let name = document.createElement('h3');
    name.textContent = document.getElementById('firstName').value + " " + document.getElementById('surname').value;
    let title = document.createElement('h2');
    title.textContent = document.getElementById('blogTitle').value;
    let blogBody = document.createElement('p');
    blogBody.textContent = document.getElementById('blogBody').value;
    const date = new Date();
    const formattedDate = date.toLocaleDateString('en-GB');
    let contentDate = document.createElement('h4');
    contentDate.textContent = formattedDate;
    const blogDiv = document.createElement('div');
    const blogTitleDiv = document.createElement('div');
    blogTitleDiv.appendChild(title);
    blogTitleDiv.appendChild(name);
    blogTitleDiv.appendChild(contentDate);
    blogDiv.appendChild(blogTitleDiv);
    blogDiv.appendChild(blogBody);
    blogDiv.classList.add('blogSquare');
    blogTitleDiv.classList.add('blogTitleSquare');
    contentDiv.insertBefore(blogDiv, contentDiv.children[0]);
    blogForm.reset();
})