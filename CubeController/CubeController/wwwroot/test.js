var tableBody = document.querySelector('#table-body');
function test() {
    var tr = tableBody.insertRow();
    var td = tr.insertCell(0);
    var textNode = document.createTextNode('I was added via TypeScript');
    td.appendChild(textNode);
}
//module test {
//    export function sayHello() {
//        currentMove.value = 'Nerds';
//        console.log('Ran');
//    }
//}
//# sourceMappingURL=test.js.map