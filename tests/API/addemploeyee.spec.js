import { test, expect } from "@playwright/test"


import { faker } from "@faker-js/faker"

test("add employeyee with API ", async ({ request }) => {

    const addempurl = "https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/pim/employees"

    const firstName = faker.person.firstName()
    const lastname = faker.person.lastName()
    const middleName = faker.person.middleName()
    const empid = faker.string.alphanumeric(6)

    const startTime =  Date.now();
    const addEmployeeRes = await request.post(addempurl, {
        headers: {
            "Cookie": "orangehrm=btoc6dik9jjm2rpqard31mdunk"
        }, data: {
            "firstName": firstName,
            "middleName": middleName,
            "lastName": lastname,
            "empPicture": null,
            "employeeId": empid
        }


    })
    const endTime= Date.now()

    const responseTime = endTime-startTime

    console.log("Response time = " + responseTime)

    expect(responseTime).toBeLessThan(2000)

    expect(addEmployeeRes.status()).toBe(200)

    const jsonresponseBody = await addEmployeeRes.json()

    console.log(jsonresponseBody)

    expect(jsonresponseBody.data.firstName).toBe(firstName)
    expect(jsonresponseBody.data.lastName).toBe(lastname)
    expect(jsonresponseBody.data.middleName).toBe(middleName)

    expect(jsonresponseBody.data.employeeId).toBe(empid)





})