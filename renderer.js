let capas = []

function addCapa() {
  const title = document.getElementById('title').value
  const root = document.getElementById('root').value
  const status = document.getElementById('status').value

  capas.push({
    title,
    root,
    status,
  })

  render()
}

function render() {
  const list = document.getElementById('list')
  list.innerHTML = ''

  capas.forEach((c) => {
    const li = document.createElement('li')
    li.innerText = `${c.title} | ${c.root} | ${c.status}`
    list.appendChild(li)
  })

  document.getElementById('count').innerText = capas.length
}
