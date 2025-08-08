import { exec } from "child_process";
import { readdir } from "fs/promises";
// import exiftool from "exiftool";

// const path =
//   "C:\\Users\\Fuel-Farhan.Farizan\\Downloads\\Compressed\\Done\\ALL_PHOTOS";
const path =
  "C:\\Users\\Fuel-Farhan.Farizan\\Downloads\\Compressed\\Done\\ALL_PHOTOS\\date-unknown";

const useCMD = (command: string) => {
  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error(`Error: ${error.message}`);
      return;
    }
    if (stderr) {
      console.error(`Stderr: ${stderr}`);
      return;
    }
    console.log(`Output:\n${stdout}`);
  });
};

let delFileName: string[] = [];
const listOfFile = await readdir(path);
const exifCommand = listOfFile
  .map((f) => {
    const match1 = f.match(/-\d{8}-/g);
    const match2 = f.match(/\d{2}-\d{4}_\d{2}/g);

    console.log(f);

    // const edited = f.match(/screenshot/g)
    // if(edited) {
    //   // console.log(`del ${path}\\${f}`)
    //   return `del ${path}\\${f}`;
    // }

    // const duplicated = f.match(/\(\d\)/g);
    // console.log(f.replace(/ /g, "").split(/\(.*?\)/g));
    // if (duplicated) {
    // console.log(`del ${path}\\${f}`)
    // return `del ${path}\\${f}`;
    // delFileName.push(f.replace(/ /g, "").split("(")[0]);
    // }

    // console.log(delFileName);

    // if (match1) {
    //   let newmatch1 = match1[0].split("-")[1];
    //   const year = newmatch1.slice(0, 4);
    //   const month = newmatch1.slice(4, 6);
    //   const day = newmatch1.slice(6, 8);
    //   return `cd ${path} && exiftool -overwrite_original -FileModifyDate="${year}:${month}:${day} 00:00:00" ${f}`;
    // } else if (match2) {
    //   const year = match2[0].split("-")[1].split("_")[0];
    //   const month = match2[0].split("-")[0];
    //   const day = match2[0].split("-")[1].split("_")[1];
    //   return `cd ${path} && exiftool -overwrite_original -FileModifyDate="${year}:${month}:${day} 00:00:00" ${f}`;
    // }

    // const match = f.match(/\GH/g);
    // if (match) {
    //   const year = new Date(
    //     JSON.parse(f.split("_")[1].split(".")[0])
    //   ).getFullYear();
    //   const month = new Date(
    //     JSON.parse(f.split("_")[1].split(".")[0])
    //   ).getUTCMonth();
    //   const day = new Date(
    //     JSON.parse(f.split("_")[1].split(".")[0])
    //   ).getDate();
    //   console.log(new Date(
    //     JSON.parse(f.split("_")[1].split(".")[0])
    //   ));
    //   console.log(month);

    //   console.log(
    //     `exiftool -overwrite_original -FileModifyDate="${year}:${month}:${day} 00:00:00" ${f}`
    //   );
    //   return `cd ${path} && exiftool -overwrite_original -FileModifyDate="${year}:${month}:${day} 00:00:00" ${f}`;
    // }
  })
  .filter((item) => item != undefined);

// console.log(delFileName)

for (const command of exifCommand) {
  console.log(command);
  // useCMD(command);
}

// useCMD(
//   "del C:\\Users\\Fuel-Farhan.Farizan\\Downloads\\Compressed\\Done\\ALL_PHOTOS\\8T3A0001(1).JPG"
// );
