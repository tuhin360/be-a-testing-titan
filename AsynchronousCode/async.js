import CryptoJS from "crypto-js";

export function encryptMessage(message, key, callback) {
  const encryptedMessage = CryptoJS.AES.encrypt(message, key).toString();
  callback(encryptedMessage);
}

export function encryptMessagePromise(message, key) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const encryptedMessage = CryptoJS.AES.encrypt(message, key).toString();
      if (encryptedMessage) {
        resolve(encryptedMessage);
      } else {
        reject(new Error("Encryption failed."));
      }
    }, 2000);
  });
}

// const message = {
//   name: "John Doe",
//   password: "password123",
// };

// const secretKey =
//   "5df5c1b2da9faa36e42084c60f8c4fe4ec97ca38e7717d3f1af0167900b3a2b3";

// encryptMessage(JSON.stringify(message), secretKey, (encryptedMessage) => {
//   console.log("Encrypted message:", encryptedMessage);
// });

// encryptMessagePromise(JSON.stringify(message), secretKey)
//   .then((encryptedMessage) => {
//     console.log("Encrypted message:", encryptedMessage);
//   })
//   .catch((error) => {
//     console.error("Encryption failed:", error);
//   });
