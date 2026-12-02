const QuestionnaireResponse =
require("../db_schema/QuestionnaireResponseSchema");

exports.GetResponses = async (req,res)=>{

    const responses =
        await QuestionnaireResponse.find()

        .populate("UserId")

        .populate("TemplateId"); 

    res.json(responses);

};

exports.GetResponse=async(req,res)=>{

    const response=
        await QuestionnaireResponse.findById(req.params.id);

    res.json(response);

};

exports.SaveDraft=async(req,res)=>{

    const response=
        await QuestionnaireResponse.findOneAndUpdate(

            {

                UserId:req.user.id,
                TemplateId:req.body.TemplateId

            },

            req.body,

            {

                upsert:true,

                new:true

            }

        );

    res.json(response);

};

exports.SubmitQuestionnaire=async(req,res)=>{

    const response=
        await QuestionnaireResponse.findByIdAndUpdate(

            req.params.id,

            {

                Status:"Submitted"

            },

            {

                new:true

            }

        );

    res.json(response);

};