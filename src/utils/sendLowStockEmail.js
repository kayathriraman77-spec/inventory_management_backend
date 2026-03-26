import nodemailer from "nodemailer";

export const sendLowStockEmail = async (product) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "itachiexample@gmail.com",
        pass: "itachi",
      },
    });

    const mailOptions = {
      from: "yourgmail@gmail.com",
      to: "admin@gmail.com",
      subject: "Low Stock Alert – Inventory Management System",
      text: `
Dear Admin,

The following product has reached low stock level.

Product Name: ${product.name}
Current Quantity: ${product.quantity}
Threshold Level: ${product.reorderLevel}

Please restock the product as soon as possible.

Thank you,
Inventory Management System
      `,
    };

    await transporter.sendMail(mailOptions);

    console.log("📧 Low stock email sent");
  } catch (error) {
    console.error("Email error:", error);
  }
};