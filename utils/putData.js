export const putData = async(url, userData) => {
    const updateUrl = `${url}/api/users/${userData.id}`
    try {
		const response = await fetch(updateUrl, {
			method: "PUT",
			headers: {
				"Content-Type": "application/json",
				my_key: "my_super_secret_phrase",
			},
			body: JSON.stringify(userData),
		})
		if (!response.ok) {
			throw new Error(`HTTP error! status: ${response.status}`)
		}
		const data = await response.json()
		document.querySelector(".modal-body").innerHTML = `
        <div class="d-flex justify-content-center align-items-center" style="height: 312px;">
            <div class="alert alert-success" role="alert">
                ${data.message}
            </div>
        </div>`
	} catch (error) {
		console.log(error)
		throw error
	}
}