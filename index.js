#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Enter the mod name: ', (name) => {
  rl.question('Enter the author name: ', (author) => {
    rl.question('Enter the mod version: ', (version) => {
      const sanitizedName = name.toLowerCase().replace(/\s+/g, '');
      const sanitizedAuthor = author.toLowerCase().replace(/\s+/g, '');

      const rootDir = name;
      const javaDir = path.join(rootDir, 'src', 'main', 'java', 'com', sanitizedAuthor, sanitizedName);
      const resourcesDir = path.join(rootDir, 'src', 'main', 'resources', 'assets', sanitizedName);

      const directories = [
        path.join(javaDir),
        path.join(resourcesDir, 'textures'),
        path.join(resourcesDir, 'models')
      ];

      directories.forEach(dir => {
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
      });

      const mcmodInfo = `
[
  {
    "modid": "${sanitizedName}",
    "name": "${name}",
    "description": "A new Minecraft mod.",
    "version": "${version}",
    "mcversion": "1.12.2",
    "url": "",
    "updateUrl": "",
    "authorList": ["${author}"],
    "credits": "",
    "logoFile": "",
    "screenshots": [],
    "dependencies": []
  }
]
      `;
      fs.writeFileSync(path.join(rootDir, 'src', 'main', 'resources', 'mcmod.info'), mcmodInfo);

      const mainJava = `
package com.${sanitizedAuthor}.${sanitizedName};

import net.minecraftforge.fml.common.Mod;
import net.minecraftforge.fml.common.event.FMLInitializationEvent;

@Mod(modid = "${sanitizedName}", name = "${name}", version = "${version}")
public class Main {

    @Mod.EventHandler
    public void init(FMLInitializationEvent event) {
        System.out.println("${name} is loading!");
    }
}
      `;
      fs.writeFileSync(path.join(javaDir, 'Main.java'), mainJava);


      console.log('Minecraft mod folder structure created successfully!');
      rl.close();
    });
  });
});
