export const formFactory = () => {
    const form = document.createElement("form");
    const labelFactory = (htmlFor, text) => {
        const label = document.createElement("label");
        label.htmlFor = htmlFor;
        label.classList.add("form-label");
        label.textContent = text;
        return label;
    }
    const inputFactory = (type, id, className, ariaDescribedby) => {
        const input = document.createElement("input");
        input.type = type;
        input.id = id;
        input.classList.add(className);
        input.ariaDescribedby = ariaDescribedby;
        return input;
    }
    
    const nameInput = inputFactory("text", "userName", "form-control", "namelHelp")
    const ageInput = inputFactory("number", "userAge", "form-control", "ageHelp")
    const imageInput = inputFactory("text", "userImage", "form-control", "imageHelp")
    const genderInput = inputFactory("text", "userGender", "form-control", "genderHelp")
    

    const nameLabel = labelFactory("userName", "Name")
    const ageLabel = labelFactory("userAge", "Age")
    const imageLabel = labelFactory("userImage", "Image")
    const genderLabel = labelFactory("userGender", "Gender")
    // const appendNodeElement = (parentNode, childNode) => {
	// parentNode.appendChild(childNode)
    // }
    // const nameInput = inputFactory("text", "userName", "form-control", "namelHelp")
   // const nameInput = inputFactory("text", "userName", "form-control", "namelHelp")
    form.append(labelFactory())
    form.append(nameLabel)
    form.append(nameInput)
    form.append(ageLabel)
    form.append(ageInput)
    form.append(imageLabel)
    form.append(imageInput)
    form.append(genderLabel)
    form.append(genderInput)
    return form

}