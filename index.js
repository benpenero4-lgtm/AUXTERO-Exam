const express = require('express');
const { title } = require('process');
const app = express();
const PORT = 3000;
const data ={
    products:[
        {id:201, title:"The witcher 3: Wild Hunt", platform:"PC,Playstaion,Xbox",genre:"RPG",release_year:"2025",quantity:"250",publisher:"Ben Auxtero"},
        {id:202, title:"Grand Theft Auto V", platform:"PC, Playstaion,Xbox",genre:"Action-Adventure",release_year:"2013",quantity:"300",publisher:"Ben Auxtero"},
        {id:203, title:"Minecraft", platform: "Multi-platform",genre: "Sandbox",release_year: "2011",quantity:"500",publisher:"Ben Auxtero"},
        {id:205, title:"The Legend of Zelda: Breath of the Wild",platform:"Nintendo Switch",genre:"Action-Adventure",release_year:"2025",quantity:"220",publisher:"Ben Auxtero"},
        {id:208, titl:"Stardew Valley",platform: "Multi-platform",genre:"Simulation RPG",release_year:"2025",quantity:"280",publisher:"Ben Auxtero"},
    ]
}