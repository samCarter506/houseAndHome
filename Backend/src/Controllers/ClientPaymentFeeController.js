const PaymentFee = require("../db_schema/FeeConfiguration");


// ======================================================
// GET ACTIVE APPLICATION FEE
// ======================================================

const GetApplicationFee = async (req, res) => {

    try {

        const fee = await PaymentFee.findOne({
            Code: "APPLICATION_FEE",
            Active: true
        })
        .select(
            "_id Code Name Description Amount Currency Version"
        );


        if (!fee) {

            return res.status(404).json({

                success: false,

                message:
                    "Application fee is currently unavailable."

            });

        }


        return res.status(200).json({

            success: true,

            data: {

                FeeId: fee._id,

                FeeCode: fee.Code,

                FeeVersion: fee.Version,

                Name: fee.Name,

                Description: fee.Description,

                Amount: fee.Amount,

                Currency: fee.Currency

            }

        });

    } catch (error) {

        console.error(
            "GetApplicationFee ERROR:",
            error
        );


        return res.status(500).json({

            success: false,

            message:
                "Failed to load application fee."

        });

    }

};

module.exports = {
    GetApplicationFee
};