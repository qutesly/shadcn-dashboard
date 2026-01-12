import React from "react";
import { columns, Payment } from "./columns";
import { DataTable } from "./data-table";

const getData = async (): Promise<Payment[]> => {
  return [
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      username: "John Doe",
      email: "johndoe@gmail.com",
    },
    {
      id: "489e1d42",
      amount: 125,
      status: "success",
      username: "Jane Doe",
      email: "janedoe@gmail.com",
    },
    {
      id: "239e1d42",
      amount: 145,
      status: "success",
      username: "Mike Pence",
      email: "mikepence@gmail.com",
    },
    {
      id: "789e1d42",
      amount: 600,
      status: "success",
      username: "Dave mount",
      email: "davemount@gmail.com",
    },
    {
      id: "289e1d42",
      amount: 165,
      status: "pending",
      username: "Joe Nick",
      email: "joenick@gmail.com",
    },
    {
      id: "223e1d42",
      amount: 300,
      status: "success",
      username: "Raymond Joe",
      email: "raymondjoe@gmail.com",
    },
    {
      id: "709e1d42",
      amount: 600,
      status: "success",
      username: "Elon Jay",
      email: "elonjay@gmail.com",
    },
    {
      id: "703e1d44",
      amount: 600,
      status: "failed",
      username: "Adam Smith",
      email: "adamsmith@gmail.com",
    },
    {
      id: "321e1d42",
      amount: 900,
      status: "pending",
      username: "Monae Robinson",
      email: "monaerob@gmail.com",
    },
    {
      id: "229e1d42",
      amount: 450,
      status: "failed",
      username: "Nile Maclay",
      email: "nilemac@gmail.com",
    },
    {
      id: "338ed52f",
      amount: 100,
      status: "pending",
      username: "John Doe",
      email: "johndoe@gmail.com",
    },
    {
      id: "439e1d42",
      amount: 125,
      status: "success",
      username: "Jane Doe",
      email: "janedoe@gmail.com",
    },
    {
      id: "349e1d42",
      amount: 145,
      status: "success",
      username: "Mike Pence",
      email: "mikepence@gmail.com",
    },
    {
      id: "649e1d42",
      amount: 600,
      status: "success",
      username: "Dave mount",
      email: "davemount@gmail.com",
    },
    {
      id: "679e1d42",
      amount: 165,
      status: "pending",
      username: "Joe Nick",
      email: "joenick@gmail.com",
    },
    {
      id: "893e1d42",
      amount: 300,
      status: "success",
      username: "Raymond Joe",
      email: "raymondjoe@gmail.com",
    },
    {
      id: "790e1d42",
      amount: 600,
      status: "success",
      username: "Elon Jay",
      email: "elonjay@gmail.com",
    },
    {
      id: "754e1d44",
      amount: 600,
      status: "failed",
      username: "Adam Smith",
      email: "adamsmith@gmail.com",
    },
    {
      id: "345e1d42",
      amount: 900,
      status: "pending",
      username: "Monae Robinson",
      email: "monaerob@gmail.com",
    },
    {
      id: "459e1d42",
      amount: 450,
      status: "failed",
      username: "Nile Maclay",
      email: "nilemac@gmail.com",
    },
    {
      id: "338ed52f",
      amount: 100,
      status: "pending",
      username: "John Doe",
      email: "johndoe@gmail.com",
    },
    {
      id: "489e1d445",
      amount: 125,
      status: "success",
      username: "Jane Doe",
      email: "janedoe@gmail.com",
    },
    {
      id: "239e1d52",
      amount: 145,
      status: "success",
      username: "Mike Pence",
      email: "mikepence@gmail.com",
    },
    {
      id: "722e1d42",
      amount: 600,
      status: "success",
      username: "Dave mount",
      email: "davemount@gmail.com",
    },
    {
      id: "280e1d42",
      amount: 165,
      status: "pending",
      username: "Joe Nick",
      email: "joenick@gmail.com",
    },
    {
      id: "303e1d42",
      amount: 300,
      status: "success",
      username: "Raymond Joe",
      email: "raymondjoe@gmail.com",
    },
    {
      id: "899e1d42",
      amount: 600,
      status: "success",
      username: "Elon Jay",
      email: "elonjay@gmail.com",
    },
    {
      id: "703e1d57",
      amount: 600,
      status: "failed",
      username: "Adam Smith",
      email: "adamsmith@gmail.com",
    },
    {
      id: "321e1d02",
      amount: 900,
      status: "pending",
      username: "Monae Robinson",
      email: "monaerob@gmail.com",
    },
    {
      id: "229e1d15",
      amount: 450,
      status: "failed",
      username: "Nile Maclay",
      email: "nilemac@gmail.com",
    },
    {
      id: "338ed55f",
      amount: 100,
      status: "pending",
      username: "John Doe",
      email: "johndoe@gmail.com",
    },
    {
      id: "439e1d55",
      amount: 125,
      status: "success",
      username: "Jane Doe",
      email: "janedoe@gmail.com",
    },
    {
      id: "349e1d77",
      amount: 145,
      status: "success",
      username: "Mike Pence",
      email: "mikepence@gmail.com",
    },
    {
      id: "649e1d63",
      amount: 600,
      status: "success",
      username: "Dave mount",
      email: "davemount@gmail.com",
    },
    {
      id: "679e1d56",
      amount: 165,
      status: "pending",
      username: "Joe Nick",
      email: "joenick@gmail.com",
    },
    {
      id: "893e1d09",
      amount: 300,
      status: "success",
      username: "Raymond Joe",
      email: "raymondjoe@gmail.com",
    },
    {
      id: "790e1d51",
      amount: 600,
      status: "success",
      username: "Elon Jay",
      email: "elonjay@gmail.com",
    },
  ];
};

const PaymentsPage = async () => {
  const data = await getData();


  return (
    <div className="">
      <div className="mb-8 px-4 py-2 bg-secondary rounded-md">
        <h1 className="font-semibold">All Payments</h1>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  );
};

export default PaymentsPage;
