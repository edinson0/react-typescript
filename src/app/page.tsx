

//import {ComponentPropsWithoutRef, useState, useRef} from "react";

/*type color = "red" | "blue" | "green" | "white" | "black" | "yellow" | "gray";

type ButtonProps = {
  text: string;
  subtitle?: string;
  color?: color;
  backgroundColor?: color;
};
*/

/*type ButtonProps = {
  padding: ["top", "right"?, "bottom"?, "left"?];
};*/

/*type ButtonProps = {
  style: React.CSSProperties;
};*/

/*function Button({style}: ButtonProps) {

  return (
    <button style={style}>
      Click me
    </button>
  );
}*/

/*const Button = ({ text }: ButtonProps) => {
  return <button>{text}</button>;
};*/

/*const Button: React.FC<ButtonProps> = ({ text }) => {
  return (
    <button>
      {text}
    </button>
  );
}*/


/*function page() {
  return (
    <div>
      <Button style={{ 
        backgroundColor: "gold", 
        color: "black", 
        fontSize: "20px",
        padding: "10px 20px",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
      }}
       />
    </div>
  );
}*/


/*type ButtonProps = {
  onClick: (text: string) => void;
};

function Button({ onClick }: ButtonProps) {
  return (
    <button onClick={() => onClick("Button clicked!")}>
      Click me
    </button>
  );
}

function page() {
  return (
    <div>
      <Button onClick={() => alert("Is working")} />
    </div>
  );
}*/

/*type ButtonProps = {
  setCount: Dispatch<SetStateAction<number>>;
};

function Button({setCount}: ButtonProps) {

  return (
    <button onClick={() => setCount(10)}>
      Click me
    </button>
  );
}

function Page() {

  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>{count}</h1>
      <Button setCount={setCount} />
    </div>
  );
}*/

/*type Props = ComponentPropsWithoutRef<"button"> 

type ButtonProps = Props &{
  dark?: boolean;
  variant?: "primary" | "secondary";
};*/

/*type  ButtonProps = ComponentPropsWithoutRef<"button"> & {
  dark?: boolean;
  variant?: "primary" | "secondary";
  //children: boolean | React.ReactNode | React.ReactNode[];
}*/

/*interface Props extends ComponentPropsWithoutRef<"button"> {
  dark?: boolean;
  variant?: "primary" | "secondary";
  //children: boolean | React.ReactNode | React.ReactNode[];
}

interface ButtonProps extends Props {
  url: string;
}

function Button({dark, variant, children, url, ...rest}: ButtonProps) {
  return (
    <button {...rest} data-url={url} className={`${dark ? 'dark' : ''} ${variant || 'primary'}`}>
      {children || "Button"}
    </button>
  )
}*/

 /*const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    console.log("Button clicked!", e);
  }*/

/*type ButtonProps = ComponentPropsWithoutRef<"button"> & {
};

type User = {
  name: string;
  age: number;
  email: string;
  password: string;
}

type UserWithoutPassword = Omit<User, "password">;

type UpdateUser = Partial<User>;

type UserPublicData = Pick<User, "name" | "age" | "email">;

type OptionalUserWithOutPassword = Partial<UserWithoutPassword>;

type Status = "active" | "inactive" | "pending";

type AllowedStatus = Exclude<Status, "pending">;

function Button() {
  const [user , setUser] = useState<User|null>(null);
  const myButton = useRef<HTMLButtonElement | null>(null);

  console.log(user?.name);
  console.log(user?.age);

  function sendData() {
    const user: UserWithoutPassword = {
      name: "John Doe",
      age: 30,
      email: "john.doe@example.com"
    };
    return;
  }

  function updateUser(user: UpdateUser) {

  }
}*/

/*"use client";

type User = {
  name: string;
  age: number;
}

let user: unknown = {
  name: "John Doe",
  age: 30,
}
*/


"use client";

import React from 'react'

function identity<T>(value: T) {
  return value
}

function getFirstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}

interface Box<T> {
  content: T;
}

const box1: Box<string> = { content: "Hello" };
const box2: Box<number> = { content: 123 };
const box3: Box<boolean> = { content: true };

type ApiResponse<T> = {
  status: number;
  data: T;
};

const response1: ApiResponse<{name: string; age: number} > = { 
  status: 200, 
  data: {name: "John Doe", age: 30} 
};
const response2: ApiResponse<number[]> = { status: 200, data: [1, 2, 3] };

const response3: ApiResponse<string> = { status: 404, data: "Not Found" };

function Page() {

  identity<string>("Hello, World!");
  identity<number>(42);
  identity<boolean>(true);

  return (
    <div>

    </div>
  )
}

export default Page
