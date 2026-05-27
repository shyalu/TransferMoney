# Money Transfer App

## Overview

The Money Transfer App is a single page application with the functionality of transferring money and showing the past transactions in a historical transactions list. It consists of two main components: the front end built with Angular and the back end built with ASP.NET Core.

## Features

- Money transfer between accounts
- Transaction history list
- See the transactions list updated with the new transaction when a new money transfer has taken place.
- Filter the transactions list by typing a keyword in the Search field.
    - The transactions list should update immediately at every keystroke.
- Clear the filter by clicking an 'x' icon in the Search field.
- Sort the transactions list by Date, Beneficiary and Amount.

## Technologies Used

### Front End (Angular)

- Angular 17
- TypeScript
- HTML
- CSS
- Bootstrap for styling

### Back End (ASP.NET Core)

- ASP.NET Core 8
- C#
- Entity Framework Core for database operations
- SQL Server for data storage
- Swagger for API documentation

## Getting Started

### Prerequisites

- Visual Studio 2022
- VS Code
- Node.js and npm (for Angular)
- .NET SDK (for ASP.NET Core)
- SQL Server and SSMS

### Installation

#### Front End (Angular)

cd TransferMoney/transfer-money-app
npm install
ng serve

Visit http://localhost:4200 in your browser.


#### BAck End(Dot Net Core)
cd TransferMoney/TransferMoney.API
dotnet restore
dotnet run

https://localhost:7065 in your browser

#### Database Migration

run following cmd in Package Manager Cosole-

Add-Migration "Initial"
Update-Database

####Configuration

Configure the database connection in appsettings.json in the BackEnd project.

#### API Documentation

API documentation is available using Swagger. Visit https://localhost:7065/swagger for the Swagger UI.

## Motivations

Technological Learning: Explore and leverage modern web development technologies, including Angular for the front end 
and ASP.NET Core for the back end.

## Key Decisions

### Technology Stack

-Front End (Angular):Chosen for its modular and component-based architecture, enabling the creation of dynamic and responsive user interfaces.

-Back End (ASP.NET Core):Selected for its cross-platform compatibility, performance, and built-in features for building robust and scalable web applications.

-Database (SQL Server):Chosen for its reliability, transaction support, and integration capabilities with Entity Framework Core.

### Database Design

-Entity Framework Core:Utilized as the Object-Relational Mapping (ORM) framework for seamless interaction with the SQL Server database.

-Transaction History:Designed a relational database schema to efficiently store and retrieve transaction history, including details such as transaction amount, timestamps, logo, transactiontype and user identifiers.


Here are some of the things I learned from this project:

Setting up the developer environment

Creating a project .net core application 

Creating a client side front-end Angular UI for the store using the Angular CLI

Using multiple DbContext as context boundaries

Using Entity Framework code first approach to connect with db

Running db migration commands

Building a great looking UI using Bootstrap

Making reusable form components using Angular Reactive forms

Sorting, Searching and Filtering

End to end unit testing of application

Many more things as well

