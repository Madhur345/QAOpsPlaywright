const ExcelJs = require('exceljs')

const {test,expect} = require("@playwright/test")


async function writeExcelSheet(searchText, replaceText,change, filePath, sheet) {

    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet(sheet);
    const output = await readExcelSheet(worksheet, searchText)
    const cell = worksheet.getCell(output.row, output.column + change.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath)

}




async function readExcelSheet(worksheet, searchText) {

    let output = {
        row: 0,
        column: 0
    }

    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            if (cell.value === searchText) {
                output.row = rowNumber;
                output.column = colNumber;


            }
        })
    })
    return output;



}





test("Download Upload Test",async({page}) => {
const fruitSearch = 'Banana';
const updatedPrice = '350'
await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
const downloadPromise = page.waitForEvent('download');
await page.getByRole("button", { name: "Download" }).click();
const download = await downloadPromise;
const filePath = "C:/Users/pintu/Downloads/download.xlsx";
await download.saveAs(filePath);
await writeExcelSheet(fruitSearch, updatedPrice, {rowChange:0,colChange:2}, filePath, "Sheet1");
//await page.locator("#fileinput").click();
await page.locator("#fileinput").setInputFiles(filePath);
const textLocator  = page.getByText(fruitSearch);
const desiredRow = page.getByRole('row').filter({has:textLocator});
await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updatedPrice);
await page.pause();


})

