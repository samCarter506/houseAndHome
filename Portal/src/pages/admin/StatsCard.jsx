import {

    Card,
    CardContent,
    Stack,
    Typography,
    Avatar

} from "@mui/material";

export default function StatsCard({

    title,

    value,

    icon,

    color

}) {

    return (

        <Card
            elevation={0}
            sx={{
                borderRadius: 4,
                height: "100%",
                border: "1px solid #ECEFF1",

                transition: ".3s",

                "&:hover": {

                    transform: "translateY(-5px)",

                    boxShadow: "0 12px 30px rgba(0,0,0,.08)"

                }

            }}
        >

            <CardContent>

                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                >

                    <Stack>

                        <Typography
                            color="text.secondary"
                        >
                            {title}
                        </Typography>

                        <Typography
                            variant="h4"
                            fontWeight={700}
                        >
                            {value}
                        </Typography>

                    </Stack>

                    <Avatar
                        sx={{
                            bgcolor: color,
                            width: 60,
                            height: 60
                        }}
                    >

                        {icon}

                    </Avatar>

                </Stack>

            </CardContent>

        </Card>

    );

}