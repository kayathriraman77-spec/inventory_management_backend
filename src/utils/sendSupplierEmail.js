import nodemailer from "nodemailer";

const sendSupplierEmail = async (product) => {
  try {

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "shampoo7336@gmail.com",
        pass: "twxrgdzdtxtsnryl"
      }
    });

    const mailOptions = {
      from: "Inventory System <shampoo7336@gmail.com>",
      to: product.supplierEmail,
      subject: "Low Stock Alert – Inventory Management System",

      text: `
Dear ${product.supplierName},

The stock level for one of your supplied products has become low.

Product Name: ${product.name}
Current Quantity: ${product.quantity}

Please arrange to restock this product as soon as possible.

Thank you,
Inventory Management System
      `
    };

    await transporter.sendMail(mailOptions);

    console.log("📧 Supplier email sent");

  } catch (error) {
    console.error("Email error:", error);
  }
};

export default sendSupplierEmail;