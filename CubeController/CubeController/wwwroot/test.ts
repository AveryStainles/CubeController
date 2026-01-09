const tableBody: HTMLTableElement = <HTMLTableElement>document.querySelector('#table-body');

function test() {
    let tr: HTMLTableRowElement = tableBody.insertRow();
    let td: HTMLTableCellElement = tr.insertCell(0);
    let textNode: Text = document.createTextNode('I was added via TypeScript');

    td.appendChild(textNode);
}

//module test {
//    export function sayHello() {
//        currentMove.value = 'Nerds';
//        console.log('Ran');
//    }
//}