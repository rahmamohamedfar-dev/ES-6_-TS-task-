////// TASK 1
interface User {
  name: string
  age: number
}

let user1: User = {
  name: "Rahma",
  age: 22
}
console.log("1- User:", user1)

////////// TASK 2
interface Profile {
  username?: string
  email?: string
}

const profile1: Profile = {
  username: "rahma123",
  email: "rahma@gmail.com"
}
console.log("2- Profile:", profile1)

///////// TASK 3 Record
type Colors = Record<"red" | "green" | "blue", string>

let colors: Colors = {
  red: "#FF0000",
  green: "#00FF00",
  blue: "#0000FF"
}
console.log("3- Red color:", colors.red)

//////////TASK  4 Pick
interface Person {
  name: string
  age: number
  email: string
}

type PersonPreview = Pick<Person, "name" | "email">

const p1: PersonPreview = {
  name: "Rahma",
  email: "rahma@gmail.com"
}
console.log("4- PersonPreview:", p1)

////////TASK  5 Omit
type PersonWithoutAge = Omit<Person, "age">

const p2: PersonWithoutAge = {
  name: "Rahma",
  email: "rahma@gmail.com"
}
console.log("5- PersonWithoutAge:", p2)

//////// TASK 6 Exclude
type ColorsUnion = "red" | "green" | "blue" | "yellow"
type WithoutYellow = Exclude<ColorsUnion, "yellow">

const color1: WithoutYellow = "red"
console.log("6- WithoutYellow:", color1)

//////// TASK 7 Extract
type OnlyRedBlue = Extract<ColorsUnion, "red" | "blue">

let color2: OnlyRedBlue = "blue"
console.log("7- OnlyRedBlue:", color2)

//////// TASK 8 NonNullable
type MaybeString = string | null | undefined
type OnlyString = NonNullable<MaybeString>

const str: OnlyString = "Hello"
console.log("8- OnlyString:", str)