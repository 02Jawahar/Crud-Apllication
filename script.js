let items = JSON.parse(localStorage.getItem('items')) || [];

// Display items on load
displayItems();

function addItem() {
  const name = document.getElementById('name').value;
  const description = document.getElementById('description').value;

  if (name && description) {
    items.push({ name, description });
    localStorage.setItem('items', JSON.stringify(items));
    displayItems();
    document.getElementById('name').value = '';
    document.getElementById('description').value = '';
  } else {
    alert('Please fill all fields');
  }
}

function displayItems() {
  const tableBody = document.getElementById('itemList');
  tableBody.innerHTML = '';

  items.forEach((item, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>${item.description}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editItem(${index})">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteItem(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function editItem(index) {
  const newName = prompt('Enter new name', items[index].name);
  const newDesc = prompt('Enter new description', items[index].description);

  if (newName && newDesc) {
    items[index] = { name: newName, description: newDesc };
    localStorage.setItem('items', JSON.stringify(items));
    displayItems();
  }
}

function deleteItem(index) {
  if (confirm('Are you sure?')) {
    items.splice(index, 1);
    localStorage.setItem('items', JSON.stringify(items));
    displayItems();
  }
}
