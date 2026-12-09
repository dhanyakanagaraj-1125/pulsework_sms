import request from "supertest";
import app from "../app.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

beforeAll(async () =>{
    await connectTestDB();
});

beforeEach(async () =>{
    await clearTestDB();
})

afterAll(async () =>{
    await closeTestDB();  
})

describe("Student API Testing", ()=>{
    //Test Case 1
    test("GET students",async () =>{

        const response = await request(app)
        .get("/api/students")

        expect(response.statusCode).toBe(200);
    })

    //Test Case 2
    test("POST student",async ()=>{
        const newStudent ={
            name: "cba",
            email:"cba@gmail.com",
            department:"CSE",
            age:25,
            password:"cba",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        };
        const response = await request(app)
        .post("/api/students")
        .send(newStudent)

        expect(response.statusCode).toBe(201)
        expect(response.body.message).toBe("Student created successfully")
        
    })

    //Test Case 3
    test("PUT student",async ()=>{
        const newStudent ={
            name: "cba",
            email:"cba@gmail.com",
            department:"CSE",
            age:25,
            password:"cba",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        };
        const response = await request(app)
        .post("/api/students/")
        .send(newStudent)

        let studentId=response.body.student._id;

        const updatedStudent={
            name: "aza",
            email:"aza@gmail.com",
            department:"CSBS",
            age:22,
            password:"aza",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        }

        //Update Student
        const respons=await request(app)
        .put(`/api/students/${studentId}`)
        .send(updatedStudent)

        expect(respons.statusCode).toBe(200)
        
    })

    //Test Case 4
    test("DELETE student",async ()=>{
        const newStudent ={
            name: "aza",
            email:"aza@gmail.com",
            department:"CSBS",
            age:22,
            password:"aza",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        };
        const response = await request(app)
        .post("/api/students/")
        .send(newStudent)

        let studentId=response.body.student._id;

        

        //Delete Student
        const respons=await request(app)
        .delete(`/api/students/${studentId}`)

        expect(respons.statusCode).toBe(200)
        expect(respons.body.message).toBe("Deleted successfully")
        
    })


})

// //Runs before all tests
// beforeAll(async () => {
//     await connectDB();
// })

// //Runs after all tests
// afterAll(async () =>{
//     await mongoose.disconnect();
// })

// describe("Student API Testing",()=>{

//     //Test 1: Public API
//     test("GET /api/student should return success",async()=>{
//         const response = await request(app).get("/api/student");

//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("Student API routes")
//     });

//     //Test 2:API route for Studentroutes
//     test("GET /api/students should return 401",async()=>{
//         const response = await request(app)
//         .get("/api/students");

//         expect(response.status).toBe(401);
//     })
// });

