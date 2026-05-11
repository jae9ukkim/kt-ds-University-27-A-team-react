const surveyDetailData = [
    {
        id: 1,

        title: "사전 설문조사",

        questions: [
            {
                id: 1,
                type: "RADIO",
                question: "React 경험이 있습니까?",
                required: true,
                options: [
                    {
                        value: "yes",
                        label: "있음",
                    },

                    {
                        value: "no",
                        label: "없음",
                    },
                ],
            },

            {
                id: 2,
                type: "TEXT",
                question: "학습 목표를 작성해주세요.",
                required: false,
            },
        ],
    },

    {
        id: 2,
        title: "만족도 조사",
        questions: [
            {
                id: 1,
                type: "RADIO",
                question: "강의 만족도를 선택해주세요",
                required: true,
                options: [
                    {
                        value: 5,
                        label: "매우 만족",
                    },

                    {
                        value: 4,
                        label: "만족",
                    },

                    {
                        value: 3,
                        label: "보통",
                    },

                    {
                        value: 2,
                        label: "불만족",
                    },

                    {
                        value: 1,
                        label: "매우 불만족",
                    },
                ],
            },
        ],
    },
];

export default surveyDetailData;