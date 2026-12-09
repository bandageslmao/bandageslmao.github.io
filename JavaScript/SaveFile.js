let db
const request = window.indexedDB.open("TestDataBase",1)
request.onerror = (event) => {
    window.location.href = "../warpzone.html"
}
request.onsuccess = (event) => {
    db = event.target.result
}