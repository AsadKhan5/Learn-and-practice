let name ={
    firstName: "John",
    lastName: "Doe",
    printFullName:function(){
        console.log(this.firstName + " " + this.lastName);
    }
}

// name.printFullName();

let name2 ={
    firstName: "Jane",
    lastName: "Smith",
}

// function borrowing : we can use the function of one object to another object on its data using call,
//  apply and bind methods.

// name.printFullName.call(name2); // using call method

const name3 ={
    firstName: "Alice",
    lastName: "Johnson",
}

function printFullName(state, homeTown){
    console.log(this.firstName + " " + this.lastName + " from " + state + ", " + homeTown);
}

printFullName.call(name3, "California", "Los Angeles"); // using call method

printFullName.apply(name3, ["California", "Los Angeles"]); // using apply method here we need to pass the array list


const printMyName = printFullName.bind(name3, 'UP', 'Aligarh');

printMyName()

// call: it is the method which is used to invoke the function and is used to call the method of one object on another and passing 
// the object as first argument which refers to this key word of the function  and we can pass the arguments one by one.

// apply: it also the method which is used to invoke the function and it is very much similar to call but the diffrence is 
//  we  pass the arguments in the form of array.

// bind: it is also used to borrow the function of one object to another object but it does not invoke the function immediately
// rather it create the copy of the function and returns the function which can be invoked in future.

