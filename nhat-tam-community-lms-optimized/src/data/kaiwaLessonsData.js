// =============================================================================
// GIÁO ÁN KAIWA THEO CHỦ ĐỀ (41 BÀI: N3A • N3B • N3C)
// =============================================================================

export const KAIWA_TIERS = [
  {
    "id": "ALL",
    "label": "Tất cả",
    "subtitle": "Trọn bộ 6 tuần: N3A • N3B • N3C"
  },
  {
    "id": "N3A",
    "label": "N3A (Tuần 1–2)",
    "subtitle": "14 bài Kaiwa"
  },
  {
    "id": "N3B",
    "label": "N3B (Tuần 3–4)",
    "subtitle": "13 bài Kaiwa"
  },
  {
    "id": "N3C",
    "label": "N3C (Tuần 5–6)",
    "subtitle": "14 bài Kaiwa"
  }
];

export const KAIWA_LESSONS_2026 = [
  {
    "id": "kaiwa_1_1",
    "tier": "N3A",
    "week": 1,
    "day": 1,
    "code": "N3A • Tuần 1 - Ngày 1",
    "level": "N3A",
    "topic": "Xin phép & Liên lạc",
    "titleJa": "許可をもらおう",
    "titleVi": "Xin phép nghỉ học / xin về sớm",
    "grammar": "Thể bị động (受身), thể sai khiến (使役), bị động sai khiến (使役受身)",
    "vocab": "キッチンで、リビングで、マイナ保険証、オンライン授業、早退",
    "goalVi": "Biết cách trình bày lý do sức khỏe hoặc việc cá nhân (chuyển nhà) để xin phép giáo viên/cửa hàng trưởng một cách lịch sự.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "あなたは学生です。昨日から体調が悪く、病院へ行って薬をもらいましたが、まだ良くなりません。今日の授業を休ませてほしいと先生にお願いしましょう。",
        "roleBJa": "あなたは先生です。Aさんの体調を気遣い、ゆっくり休むように伝えて、課題や復習の方法を案内しましょう。",
        "roleAVi": "Bạn là học viên, từ hôm qua bị ốm đã đi khám (dùng thẻ bảo hiểm My Number) và uống thuốc nhưng chưa đỡ. Xin giáo viên nghỉ học hôm nay (hoặc xin nghe lại bản ghi/học online).",
        "roleBVi": "Bạn là giáo viên. Lắng nghe tình hình sức khỏe của A, dặn nghỉ ngơi và hướng dẫn cách theo kịp bài."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "あなたはアルバイトの学生です。来週の土曜日16時に引っ越し業者が来ますが、シフトが16時まで入っています。店長に早退させてもらえるか相談しましょう。",
        "roleBJa": "あなたは店長です。Aさんの事情を聞き、何時に帰りたいかを確認して、シフトを調整してあげましょう。",
        "roleAVi": "Bạn là học viên, thứ 7 tuần tới 16:00 có hẹn với bên vận chuyển chuyển nhà nhưng ca làm thêm đến 16:00 mới xong. Trao đổi với cửa hàng trưởng xin về sớm.",
        "roleBVi": "Bạn là cửa hàng trưởng. Hỏi rõ giờ cần về, kiểm tra lịch ca làm và phản hồi cho A."
      }
    ],
    "dialogue": [
      {
        "speaker": "A (Học viên)",
        "ja": "先生、申し訳ありません。昨日から熱があって病院へ行き、薬をもらったのですが、なかなかよくならなくて…。今日、授業を休ませていただけないでしょうか。",
        "vi": "Thầy/Cô ơi, em xin lỗi ạ. Từ hôm qua em bị sốt, đã đi bệnh viện lấy thuốc nhưng mãi chưa đỡ... Hôm nay cho phép em nghỉ học được không ạ?"
      },
      {
        "speaker": "B (Giáo viên)",
        "ja": "それは大変ですね。無理をしないでゆっくり休んでください。熱が下がらなかったら、もう一度受診してくださいね。",
        "vi": "Vất vả quá nhỉ. Em đừng cố quá mà hãy nghỉ ngơi cho khỏe nhé. Nếu sốt không hạ thì nhớ đi khám lại đấy."
      },
      {
        "speaker": "A (Học viên)",
        "ja": "ありがとうございます。今日の配布資料はクラスアプリで確認して、家で復習しておきます。",
        "vi": "Em cảm ơn ạ. Tài liệu phát hôm nay em sẽ xem trên ứng dụng lớp học và tự ôn ở nhà ạ."
      },
      {
        "speaker": "B (Giáo viên)",
        "ja": "はい、分からないところがあればチャットでいつでも質問してください。お大事に。",
        "vi": "Ừ, có chỗ nào chưa hiểu thì cứ nhắn tin hỏi bất cứ lúc nào nhé. Chúc em mau khỏe."
      }
    ]
  },
  {
    "id": "kaiwa_1_2",
    "tier": "N3A",
    "week": 1,
    "day": 2,
    "code": "N3A • Tuần 1 - Ngày 2",
    "level": "N3A",
    "topic": "Nấu ăn & Chuẩn bị",
    "titleJa": "料理を作りましょう",
    "titleVi": "Cùng nấu ăn & Chuẩn bị Bento",
    "grammar": "〜ないと、〜ちゃう・じゃう、〜とく（〜ておく）",
    "vocab": "料理を作りましょう、お弁当、揚げ春巻き、ピクニック、冷凍食品",
    "goalVi": "Sử dụng tự nhiên dạng rút gọn văn nói (〜ないと・〜ちゃう・〜とく) khi bàn bạc chuẩn bị đồ ăn cùng gia đình/người yêu.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "明日友達とピクニックへ行く予定です。お弁当を持って行きたいので、今夜のうちにお母さんと一緒に材料を準備しましょう。",
        "roleBJa": "あなたはAさんのお母さんです。お弁当のメニューを相談し、今夜準備しておくことを一緒に決めましょう。",
        "roleAVi": "Ngày mai đi picnic cùng bạn, muốn mang cơm hộp (bento) nên bàn với mẹ chuẩn bị nguyên liệu từ tối nay.",
        "roleBVi": "Bạn là mẹ của A. Cùng A lên thực đơn, phân công việc cần chuẩn bị trước."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "今日は恋人が家に遊びに来ます。二人で一緒に揚げ春巻きを作りましょう。",
        "roleBJa": "あなたはAさんの恋人です。ライスペーパーやひき肉などの材料を買って来ました。作り方や手伝うことを聞きましょう。",
        "roleAVi": "Hôm nay người yêu đến nhà chơi, hai người cùng làm món nem rán (揚げ春巻き).",
        "roleBVi": "Bạn là người yêu của A, đã mua nguyên liệu (bánh tráng, thịt, miến) mang đến và hỏi cách phụ giúp."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "明日ピクニックに行くから、今夜のうちにお弁当の材料を切っとかないとね。",
        "vi": "Ngày mai đi picnic rồi nên tối nay phải cắt sẵn nguyên liệu làm bento thôi nhỉ."
      },
      {
        "speaker": "B",
        "ja": "そうだね。朝になって慌てちゃうと大変だから、から揚げの下味もつけとこうか。",
        "vi": "Đúng đấy. Sáng mai mà cuống lên thì mệt lắm, hay là ướp sẵn gà chiên karaage luôn nhé."
      },
      {
        "speaker": "A",
        "ja": "ありがとう！飲み物もコンビニで買うと高いから、マイボトルにお茶を入れとくね。",
        "vi": "Cảm ơn nhiều! Đồ uống mua ở combini dạo này cũng đắt nên mình pha sẵn trà vào bình cá nhân nhé."
      },
      {
        "speaker": "B",
        "ja": "いいね！楽しみになってきたよ。",
        "vi": "Hay đấy! Bắt đầu thấy háo hức rồi."
      }
    ]
  },
  {
    "id": "kaiwa_1_3",
    "tier": "N3A",
    "week": 1,
    "day": 3,
    "code": "N3A • Tuần 1 - Ngày 3",
    "level": "N3A",
    "topic": "Ẩm thực Nhật – Việt",
    "titleJa": "料理の話をしましょう",
    "titleVi": "Trò chuyện về món ăn & Bento",
    "grammar": "〜みたい、〜らしい、〜っぽい",
    "vocab": "料理を作りましょう②、お弁当、自炊、物価高、和食",
    "goalVi": "Vận dụng linh hoạt 〜みたい・〜らしい・〜っぽい để khen ngợi món ăn, hỏi công thức và chia sẻ món Nhật yêu thích.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "会社の昼休みに、同僚のBさんが作ったきれいなお弁当を見ました。感想を伝えて、作り方のコツを聞きましょう。",
        "roleBJa": "あなたはAさんの同僚です。節約と健康のために自炊していることを話し、簡単な作り置きレシピを紹介しましょう。",
        "roleAVi": "Giờ nghỉ trưa ở công ty thấy hộp bento tự làm của đồng nghiệp vừa đẹp vừa ngon, hãy khen và hỏi cách làm tiết kiệm thời gian.",
        "roleBVi": "Bạn là đồng nghiệp của A. Chia sẻ bí quyết tự nấu bento (自炊) vừa ngon vừa tiết kiệm trong thời kỳ vật giá tăng."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "カフェで友達のBさんと、一番好きな日本料理について話しましょう（好きな理由、よく食べるお店など）。",
        "roleBJa": "あなたはAさんの友達です。Aさんの話を聞きながら質問したり、自分のおすすめのお店を紹介したりしましょう。",
        "roleAVi": "Ngồi quán cà phê trò chuyện với bạn về món ăn Nhật bạn thích nhất (lý do, ăn cùng ai, ở đâu).",
        "roleBVi": "Bạn là bạn của A. Đặt câu hỏi gợi mở và chia sẻ thêm quán ngon bạn biết."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "わあ、今日のお弁当、お店のランチみたいにきれいですね！毎朝作っているんですか。",
        "vi": "Ồ, hộp bento hôm nay của bạn đẹp như cơm trưa ngoài quán ấy! Sáng nào bạn cũng tự nấu à?"
      },
      {
        "speaker": "B",
        "ja": "ありがとう。最近外食も高くなったから、週末に作り置きして朝詰めるだけなんだよ。",
        "vi": "Cảm ơn nhé. Dạo này ăn ngoài cũng đắt hơn nên cuối tuần mình nấu sẵn rồi sáng chỉ việc xếp vào hộp thôi."
      },
      {
        "speaker": "A",
        "ja": "なるほど！卵焼きが少し甘っぽくて美味しそうですね。作り方を教えてもらえませんか。",
        "vi": "Ra vậy! Món trứng cuộn trông có vẻ hơi ngọt ngon quá. Bạn chỉ mình cách làm với nhé."
      },
      {
        "speaker": "B",
        "ja": "もちろん！SNSに載っていた簡単レシピがあるから、あとでリンク送るね。",
        "vi": "Tất nhiên rồi! Mình có công thức đơn giản trên mạng xã hội, lát mình gửi link cho nhé."
      }
    ]
  },
  {
    "id": "kaiwa_1_4",
    "tier": "N3A",
    "week": 1,
    "day": 4,
    "code": "N3A • Tuần 1 - Ngày 4",
    "level": "N3A",
    "topic": "Dọn dẹp & Nhà cửa",
    "titleJa": "掃除しましょう",
    "titleVi": "Dọn dẹp nhà cửa & Sửa đồ gia dụng",
    "grammar": "〜ようにする、〜ように、〜ようになった",
    "vocab": "掃除しましょう、掃除機、ロボット掃除機、片付ける、修理",
    "goalVi": "Diễn đạt thói quen dọn dẹp gọn gàng (〜ようにする) và sự thay đổi thói quen (〜ようになった).",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "友達のBさんの家に遊びに来ました。部屋がとてもきれいに片付いているので、毎日きれいに保つ秘訣を聞きましょう。",
        "roleBJa": "あなたはBさんです。毎日10分だけ片付ける習慣や、ゴミ分別アプリの使い方などをアドバイスしましょう。",
        "roleAVi": "Đến nhà bạn chơi thấy phòng rất gọn gàng sạch sẽ, hỏi bí quyết dọn dẹp hằng ngày.",
        "roleBVi": "Chia sẻ mẹo giữ phòng sạch (mỗi ngày dọn 10 phút, dùng robot hút bụi hoặc phân loại đồ dùng)."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "日曜日に兄（姉）と一緒に大掃除をしていますが、掃除機が動かなくなってしまいました。直してもらえるか頼みましょう。",
        "roleBJa": "あなたはAさんの兄（姉）です。電源やフィルターを確認しながら、一緒に掃除を進めましょう。",
        "roleAVi": "Chủ nhật dọn nhà cùng anh/chị nhưng máy hút bụi không chạy, nhờ anh/chị kiểm tra sửa giúp.",
        "roleBVi": "Kiểm tra nguồn/pin/bộ lọc máy hút bụi và hướng dẫn cùng dọn dẹp."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "すごい、部屋がいつもきれいですね！どうやってこんなにきれいに保っているんですか。",
        "vi": "Tuyệt quá, phòng bạn lúc nào cũng sạch bóng! Làm sao bạn giữ gọn gàng được như vậy thế?"
      },
      {
        "speaker": "B",
        "ja": "昔は散らかっていたんだけど、毎日寝る前に10分だけ片付けるようにしてから、きれいな状態を保てるようになったんだよ。",
        "vi": "Trước đây cũng bừa bộn lắm, nhưng từ khi tập thói quen mỗi tối trước khi ngủ dọn 10 phút thì giữ được phòng sạch hẳn đấy."
      },
      {
        "speaker": "A",
        "ja": "なるほど。あと、ゴミの分別も日本は細かいから大変じゃないですか。",
        "vi": "Ra vậy. Mà phân loại rác ở Nhật chi tiết lắm, bạn có thấy vất vả không?"
      },
      {
        "speaker": "B",
        "ja": "市のゴミ分別アプリを入れるようにしたら、すぐ調べられてすごく楽になったよ。",
        "vi": "Mình cài ứng dụng phân loại rác của thành phố nên tra cái là ra ngay, nhàn hơn hẳn đấy."
      }
    ]
  },
  {
    "id": "kaiwa_1_5",
    "tier": "N3A",
    "week": 1,
    "day": 5,
    "code": "N3A • Tuần 1 - Ngày 5",
    "level": "N3A",
    "topic": "Nhờ vả & Mua sắm siêu thị",
    "titleJa": "お願い",
    "titleVi": "Nhờ vả & Hỏi cách đi siêu thị tại Nhật",
    "grammar": "〜ように、〜ますように",
    "vocab": "洗濯をしましょう、洗濯物、セルフレジ、エコバッグ、キャッシュレス",
    "goalVi": "Biết cách nhờ người thân xử lý việc gấp (thu đồ phơi khi trời mưa) và hỏi tiền bối về siêu thị, thanh toán tự động (セルフレジ).",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "朝、洗濯物を外に干して学校へ行きましたが、急に強い雨が降ってきました。家にいるお母さんに電話して取り込んでもらいましょう。",
        "roleBJa": "あなたはAさんのお母さんです。電話に出て、すぐ洗濯物を取り込んでおくから安心するように伝えましょう。",
        "roleAVi": "Sáng nay phơi đồ trước khi đi học, trời bỗng đổ mưa rào (ゲリラ豪雨). Gọi điện/nhắn tin nhờ mẹ ở nhà thu giúp.",
        "roleBVi": "Bạn là mẹ của A. Nghe điện thoại và trấn an A là sẽ thu đồ ngay."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "日本に来たばかりで、近くの安いスーパーやセルフレジの使い方がよく分かりません。先輩に教えてもらいましょう。",
        "roleBJa": "あなたは先輩です。おすすめのスーパーの場所と、エコバッグやキャッシュレス決済について親切に説明しましょう。",
        "roleAVi": "Mới sang Nhật làm việc/học tập, chưa rõ siêu thị gần nhà ở đâu và cách dùng quầy tự thanh toán (セルフレジ) + túi vải (エコバッグ).",
        "roleBVi": "Bạn là tiền bối. Chỉ đường tới siêu thị giá tốt và hướng dẫn cách mua sắm, thanh toán không tiền mặt."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "先輩、すみません。近くで安くて買いやすいスーパーはどこにありますか。",
        "vi": "Senpai ơi cho em hỏi chút. Gần đây có siêu thị nào giá rẻ mà dễ mua không ạ?"
      },
      {
        "speaker": "B",
        "ja": "駅の北口を出て5分くらいのところに大きなスーパーがあるよ。夕方行くとお弁当が割引になるんだ。",
        "vi": "Ra cửa Bắc nhà ga đi bộ khoảng 5 phút có siêu thị lớn đấy. Chiều tối ra đó cơm hộp hay được giảm giá lắm."
      },
      {
        "speaker": "A",
        "ja": "ありがとうございます！買い物するときに気をつけることはありますか。",
        "vi": "Em cảm ơn ạ! Khi đi mua sắm có cần lưu ý gì không ạ?"
      },
      {
        "speaker": "B",
        "ja": "レジ袋は有料だから、エコバッグを忘れないようにね。セルフレジもスマホ決済が使えるから便利だよ。",
        "vi": "Túi ni-lông tính phí nên nhớ đừng quên mang túi vải nhé. Quầy tự thanh toán cũng dùng được ví điện thoại nên tiện lắm."
      }
    ]
  },
  {
    "id": "kaiwa_1_6",
    "tier": "N3A",
    "week": 1,
    "day": 6,
    "code": "N3A • Tuần 1 - Ngày 6",
    "level": "N3A",
    "topic": "Gia đình & Nuôi dạy con",
    "titleJa": "子育てが大変！",
    "titleVi": "Chia sẻ việc nhà, chăm con & Quà sinh nhật",
    "grammar": "Vようと思う、Vようとする、Vようとしない",
    "vocab": "子どもやペットの世話、家事分担、産後パパ育休、誕生日プレゼント",
    "goalVi": "Thảo luận cởi mở về chia sẻ việc nhà, chăm sóc con cái (gắn với xu hướng nam giới Nhật nghỉ thai sản 産後パパ育休 từ 2022–2026).",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "小さな子どもが1人いて、仕事と家事・育児の両立がとても大変です。配偶者に家事分担をお願いしましょう。",
        "roleBJa": "あなたはAさんの配偶者です。仕事が忙しいですが、相手の大変さを受け止めて、自分にできる家事や送り迎えを相談しましょう。",
        "roleAVi": "Hai vợ chồng có 1 con nhỏ, bạn thấy chăm con và làm việc nhà rất vất vả, muốn bàn với chồng chia sẻ việc nhà.",
        "roleBVi": "Bạn là chồng của A, công việc bận nhưng lắng nghe vợ và bàn cách sắp xếp thời gian (hoặc xin làm từ xa / chia việc cuối tuần)."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "来週はあなたの誕生日です。ずっと欲しかったプレゼントを買ってもらえるように、お父さん（お母さん）にお願いしましょう。",
        "roleBJa": "あなたはAさんの親です。なぜそれが欲しいのか理由を聞いて、条件を話し合いましょう。",
        "roleAVi": "Tuần tới là sinh nhật bạn, hãy thuyết phục bố/mẹ mua món quà bạn mong muốn.",
        "roleBVi": "Bạn là bố/mẹ của A. Hỏi lý do và đưa ra điều kiện/thỏa thuận hợp lý."
      }
    ],
    "dialogue": [
      {
        "speaker": "A (Vợ)",
        "ja": "ねえ、最近仕事と子育ての両立が本当に大変で…。もう少し家事を分担しようと思わない？",
        "vi": "Anh ơi, dạo này vừa đi làm vừa chăm con vất vả quá... Anh có nghĩ mình nên chia sẻ việc nhà thêm không?"
      },
      {
        "speaker": "B (Chồng)",
        "ja": "ごめん、残業が多くて家のことを任せっきりにしていたね。平日の皿洗いとゴミ出しは僕がやるようにするよ。",
        "vi": "Anh xin lỗi, dạo này tăng ca nhiều nên để em gánh hết việc nhà. Rửa bát và đổ rác ngày thường để anh làm nhé."
      },
      {
        "speaker": "A (Vợ)",
        "ja": "本当に？助かるわ。週末の買い物も一緒に行けると嬉しいな。",
        "vi": "Thật á? Đỡ quá. Cuối tuần đi siêu thị cùng nhau nữa thì em vui lắm."
      },
      {
        "speaker": "B (Chồng)",
        "ja": "うん、来月はリモートワークの日も増やそうと思ってるから、子どもの送り迎えも交代しよう。",
        "vi": "Ừ, tháng sau anh định tăng thêm ngày làm việc tại nhà nên mình chia nhau đưa đón con luôn nhé."
      }
    ]
  },
  {
    "id": "kaiwa_1_7",
    "tier": "N3A",
    "week": 1,
    "day": 7,
    "code": "N3A • Tuần 1 - Ngày 7",
    "level": "N3A",
    "topic": "Thuyết trình Tuần 1",
    "titleJa": "発表会①：一番好きな食べ物",
    "titleVi": "Thuyết trình: Giới thiệu món ăn bạn yêu thích nhất",
    "grammar": "Tổng hợp ngữ pháp Tuần 1 (〜みたい・〜ようにする・〜ようと思う)",
    "vocab": "食べ物、味、おすすめ、思い出、ベトナム料理、日本食",
    "goalVi": "Rèn kỹ năng nói liên tục 2–3 phút giới thiệu món ăn yêu thích nhất (hương vị, lý do thích, kỷ niệm gắn bó).",
    "roleplays": [
      {
        "title": "発表会テーマ",
        "roleAJa": "「一番好きな食べ物」について2〜3分で発表しましょう（味の特徴、好きな理由、思い出など）。",
        "roleBJa": "発表を聞いて、感想を伝えたり1〜2つ質問したりしましょう。",
        "roleAVi": "Chuẩn bị 1 phút và trình bày 2–3 phút về món ăn bạn yêu thích nhất (món Việt hoặc món Nhật), nêu nguồn gốc, hương vị và gợi ý quán ngon.",
        "roleBVi": "Cả lớp lắng nghe và đặt 1–2 câu hỏi giao lưu sau bài thuyết trình."
      }
    ],
    "dialogue": [
      {
        "speaker": "Người thuyết trình",
        "ja": "皆さん、こんにちは。今日は私が一番好きな食べ物、「フォー」について紹介します。",
        "vi": "Xin chào mọi người. Hôm nay mình xin giới thiệu về món ăn mình yêu thích nhất, đó là Phở."
      },
      {
        "speaker": "Người thuyết trình",
        "ja": "フォーは米粉の麺と、じっくり煮込んだ温かいスープが特徴のベトナム料理です。最近は日本のスーパーでも簡単に材料が買えるようになりました。",
        "vi": "Phở là món ăn Việt Nam đặc trưng với sợi bánh phở từ bột gạo và nước dùng hầm nóng hổi. Gần đây ở siêu thị Nhật cũng mua được nguyên liệu rất dễ dàng."
      },
      {
        "speaker": "Người thuyết trình",
        "ja": "仕事で疲れた日に食べると、ホッとして元気が出ます。皆さんもぜひ食べてみてください！",
        "vi": "Những ngày đi làm mệt mà được ăn một bát phở là thấy nhẹ nhõm và có thêm năng lượng ngay. Mọi người nhất định hãy ăn thử nhé!"
      },
      {
        "speaker": "Bạn cùng lớp",
        "ja": "美味しそうですね！日本でお勧めのベトナム料理屋さんはありますか。",
        "vi": "Nghe ngon quá! Ở Nhật bạn có biết quán ăn Việt Nam nào ngon để giới thiệu không?"
      }
    ]
  },
  {
    "id": "kaiwa_2_1",
    "tier": "N3A",
    "week": 2,
    "day": 1,
    "code": "N3A • Tuần 2 - Ngày 1",
    "level": "N3A",
    "topic": "Lập kế hoạch & Dã ngoại",
    "titleJa": "計画を立てましょう",
    "titleVi": "Lập kế hoạch du lịch công ty & BBQ",
    "grammar": "ばかり、だけしか、さえ",
    "vocab": "計画を立てましょう、会社旅行、BBQ、予算、予約アプリ",
    "goalVi": "Biết cách bàn bạc phân công công việc, ngân sách và chốt lịch cho chuyến đi tập thể.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "来月、社員旅行があります。同僚のBさんと一緒に、行き先・移動手段・予算などの計画を立てましょう。",
        "roleBJa": "あなたは同僚です。若い社員からベテラン社員まで全員が楽しめるプランをAさんと相談しましょう。",
        "roleAVi": "Tháng sau công ty tổ chức du lịch (社員旅行). Bạn và đồng nghiệp B phụ trách lên kế hoạch (địa điểm, phương tiện, ngân sách).",
        "roleBVi": "Cùng A trao đổi phương án phù hợp với cả nhân viên trẻ và người lớn tuổi."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "来週の日曜日に友達とBBQをします。買い出しの分担や集合時間、場所の予約についてBさんと話し合いましょう。",
        "roleBJa": "あなたは友達です。食材・飲み物・道具の準備と割り勘の方法を一緒に決めましょう。",
        "roleAVi": "Chủ nhật tuần tới nhóm bạn tổ chức BBQ ngoài trời. Bàn với B xem cần chuẩn bị đồ ăn, dụng cụ và đặt chỗ.",
        "roleBVi": "Phân công mua thực phẩm, kiểm tra quy định khu BBQ và cách chia tiền (割り勘)."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "来月の社員旅行の計画、そろそろ決めないとね。温泉地とテーマパーク、どっちがいいと思う？",
        "vi": "Kế hoạch du lịch công ty tháng sau sắp phải chốt rồi nhỉ. Khu suối nước nóng hay công viên giải trí, bạn thấy bên nào hơn?"
      },
      {
        "speaker": "B",
        "ja": "最近のアンケートを見ると、ゆっくり休める温泉地ばかり希望が集まっているみたいだよ。",
        "vi": "Xem khảo sát gần đây thì thấy toàn là nguyện vọng đi suối nước nóng để nghỉ ngơi thư giãn thôi đấy."
      },
      {
        "speaker": "A",
        "ja": "なるほど。予算さえ合えば、貸切バスを予約して日帰りか1泊2日にしようか。",
        "vi": "Ra vậy. Chỉ cần khớp ngân sách thì mình đặt xe buýt riêng đi trong ngày hoặc 2 ngày 1 đêm nhé."
      },
      {
        "speaker": "B",
        "ja": "賛成！あとで旅行サイトで料金を比較して、共有シートにまとめとくね。",
        "vi": "Đồng ý! Lát mình so sánh giá trên trang du lịch rồi tổng hợp vào bảng chung nhé."
      }
    ]
  },
  {
    "id": "kaiwa_2_2",
    "tier": "N3A",
    "week": 2,
    "day": 2,
    "code": "N3A • Tuần 2 - Ngày 2",
    "level": "N3A",
    "topic": "Tàu điện & Thời tiết cực đoan",
    "titleJa": "電車に乗りましょう",
    "titleVi": "Hỏi thông tin tàu khi mưa lớn & Tư vấn làm thêm",
    "grammar": "〜に関して、〜について、〜によれば、〜によって",
    "vocab": "電車に乗りましょう、大雨、運転見合わせ、振替輸送、アルバイト",
    "goalVi": "Hỏi nhân viên ga về tình trạng tàu chạy khi mưa lớn (線状降水帯) và xin lời khuyên tiền bối về việc làm thêm.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "明日は大雨の予報が出ています。駅の係員に電車が止まる可能性があるかどうか、振替輸送があるか確認しましょう。",
        "roleBJa": "あなたは駅員です。雨量によっては運転見合わせになる可能性があることを伝え、公式アプリでの確認方法を案内しましょう。",
        "roleAVi": "Dự báo thời tiết ngày mai có mưa rất lớn (大雨・線状降水帯). Hỏi nhân viên ga xem tàu có nguy cơ ngừng chạy không và phương án thay thế.",
        "roleBVi": "Bạn là nhân viên ga. Giải thích tùy lượng mưa tàu có thể tạm dừng, hướng dẫn xem app trạng thái tàu và tuyến xe buýt thay thế."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "日本に来たばかりの留学生です。すぐにアルバイトを始めるべきか先輩に相談しましょう。",
        "roleBJa": "あなたは日本生活2年目の先輩です。週28時間の制限や学業との両立についてアドバイスしましょう。",
        "roleAVi": "Du học sinh mới sang Nhật, băn khoăn có nên đi làm thêm ngay không (giới hạn 28 giờ/tuần).",
        "roleBVi": "Tiền bối đã ở Nhật 2 năm, chia sẻ kinh nghiệm cân bằng việc học và làm thêm."
      }
    ],
    "dialogue": [
      {
        "speaker": "A (Hành khách)",
        "ja": "すみません、明日の電車の運行に関して確認したいのですが。天気予報によれば大雨になるそうですが、止まる可能性はありますか。",
        "vi": "Xin lỗi, tôi muốn hỏi về việc vận hành tàu ngày mai ạ. Theo dự báo thời tiết thì sẽ có mưa lớn, không biết tàu có khả năng ngừng chạy không ạ?"
      },
      {
        "speaker": "B (Nhân viên ga)",
        "ja": "はい、雨の量によっては運転見合わせになる可能性があります。明日の朝、公式アプリで最新情報をご確認ください。",
        "vi": "Vâng, tùy lượng mưa mà tàu có thể tạm dừng chạy. Sáng mai bạn hãy kiểm tra thông tin mới nhất trên ứng dụng chính thức nhé."
      },
      {
        "speaker": "A (Hành khách)",
        "ja": "もし電車が止まった場合、バスは動いていますか。",
        "vi": "Nếu tàu ngừng chạy thì xe buýt có hoạt động không ạ?"
      },
      {
        "speaker": "B (Nhân viên ga)",
        "ja": "はい、現時点では路線バスは通常運行の予定です。時間に余裕を持ってお出かけください。",
        "vi": "Vâng, hiện tại xe buýt tuyến vẫn dự kiến chạy bình thường. Bạn nhớ đi sớm dư thời gian ra nhé."
      }
    ]
  },
  {
    "id": "kaiwa_2_3",
    "tier": "N3A",
    "week": 2,
    "day": 3,
    "code": "N3A • Tuần 2 - Ngày 3",
    "level": "N3A",
    "topic": "Văn hóa đi tàu & Shinkansen",
    "titleJa": "電車に乗りましょう②",
    "titleVi": "Nhường ghế ưu tiên & Mua vé Shinkansen",
    "grammar": "Danh từ hóa tính từ (〜さ), 〜こと、〜の",
    "vocab": "優先席、席を譲る、新幹線、指定席、自由席、スマートEX",
    "goalVi": "Nhắc nhở lịch sự về phép lịch sự trên tàu và đặt/mua vé Shinkansen (quầy vé hoặc app SmartEX).",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "電車の優先席に座ってスマホを見ていたため、近くに立っているお年寄りに気づきませんでした。Bさんに声をかけられたら謝って席を譲りましょう。",
        "roleBJa": "あなたは近くに立っている乗客です。お年寄りのために、Aさんに優しく声をかけて席を譲るよう促しましょう。",
        "roleAVi": "Bạn ngồi ở ghế ưu tiên (優先席) và mải xem điện thoại nên không thấy cụ ông đứng cạnh. Khi được B nhắc, hãy xin lỗi và nhường ghế ngay.",
        "roleBVi": "Bạn đứng cạnh A, nhẹ nhàng nhắc A nhường ghế ưu tiên cho cụ ông."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "東京から新大阪までの新幹線の切符を買いたいです。指定席か自由席か、大きな荷物の置き場について窓口で相談しましょう。",
        "roleBJa": "あなたはみどりの窓口の係員です。出発時間・座席の種類・特大荷物スペース付き座席を確認して発券しましょう。",
        "roleAVi": "Muốn mua vé Shinkansen từ Tokyo đi Osaka (chọn ghế đặt trước hay tự do, hành lý cỡ lớn cần đặt chỗ 特大荷物スペース).",
        "roleBVi": "Bạn là nhân viên quầy vé. Xác nhận giờ tàu, loại ghế, hành lý và xuất vé."
      }
    ],
    "dialogue": [
      {
        "speaker": "A (Hành khách)",
        "ja": "すみません、東京から新大阪まで新幹線のチケットを買いたいのですが。",
        "vi": "Xin lỗi, tôi muốn mua vé tàu Shinkansen từ Tokyo đi Shin-Osaka ạ."
      },
      {
        "speaker": "B (Nhân viên)",
        "ja": "かしこまりました。何時ごろの出発をご希望ですか。指定席と自由席のどちらがよろしいでしょうか。",
        "vi": "Vâng ạ. Quý khách muốn xuất phát khoảng mấy giờ ạ? Quý khách chọn ghế đặt trước hay ghế tự do ạ?"
      },
      {
        "speaker": "A (Hành khách)",
        "ja": "10時ごろの「のぞみ」の指定席をお願いします。大きいスーツケースがあるので、荷物スペース付きの席は空いていますか。",
        "vi": "Cho tôi ghế đặt trước chuyến Nozomi khoảng 10 giờ ạ. Tôi có va-li lớn nên còn ghế kèm chỗ để hành lý không ạ?"
      },
      {
        "speaker": "B (Nhân viên)",
        "ja": "はい、10時12分発の最後部座席が空いております。お支払いはICカードかクレジットカードも使えますよ。",
        "vi": "Vâng, chuyến 10:12 còn ghế hàng cuối ạ. Quý khách có thể thanh toán bằng thẻ IC hoặc thẻ tín dụng ạ."
      }
    ]
  },
  {
    "id": "kaiwa_2_4",
    "tier": "N3A",
    "week": 2,
    "day": 4,
    "code": "N3A • Tuần 2 - Ngày 4",
    "level": "N3A",
    "topic": "Ô tô & Di chuyển cuối tuần",
    "titleJa": "車に乗りましょう",
    "titleVi": "Lên lịch lái xe đi chơi & Bàn chuyện mua xe",
    "grammar": "〜という、〜というのは、〜というの",
    "vocab": "ドライブ、高速道路、ETC、カーシェアリング、軽自動車、維持費",
    "goalVi": "Thương lượng đổi lịch hẹn cuối tuần và thảo luận chi phí mua xe hơi (so sánh mua xe vs thuê Car Sharing phổ biến hiện nay).",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "今週の土曜日に車で京都へドライブに行こうと恋人を誘いましょう。",
        "roleBJa": "あなたはAさんの恋人です。土曜日は急に仕事が入ったため、日曜日か来週に変更できないか提案しましょう。",
        "roleAVi": "Thích lái xe đường cao tốc cuối tuần, rủ người yêu thứ 7 này lái xe đi Kyoto.",
        "roleBVi": "Thứ 7 có lịch làm thêm đột xuất nên đề xuất dời sang Chủ nhật hoặc tuần sau."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "通勤や買い物に便利なので、車を買いたいと配偶者に相談しましょう。",
        "roleBJa": "あなたは配偶者です。駐車場代・車検・保険などの維持費を心配し、軽自動車やカーシェアリングも検討しようと提案しましょう。",
        "roleAVi": "Bàn với vợ/chồng về việc mua ô tô (đi làm, đi siêu thị tiện hơn).",
        "roleBVi": "Cân nhắc chi phí bãi đỗ, bảo hiểm, đăng kiểm (車検) hoặc phương án xe cỡ nhỏ (軽自動車) / Car Sharing."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "ねえ、そろそろ通勤や買い物用に車を買おうと思ってるんだけど、どう思う？",
        "vi": "Em/Anh ơi, mình định mua một chiếc ô tô để đi làm với đi siêu thị cho tiện, thấy sao?"
      },
      {
        "speaker": "B",
        "ja": "あると便利だけど、駐車場代やガソリン代っていう維持費が毎月かなりかかるよね。",
        "vi": "Có xe thì tiện thật, nhưng phí duy trì hàng tháng như tiền bãi đỗ với xăng dầu cũng tốn kha khá đấy."
      },
      {
        "speaker": "A",
        "ja": "そうなんだよね。軽自動車の中古なら税金も安いっていう話を聞いたよ。",
        "vi": "Đúng thế. Mình nghe nói mua xe Kei cũ thì tiền thuế cũng rẻ hơn nhiều."
      },
      {
        "speaker": "B",
        "ja": "まずは週末だけカーシェアリングを試してみて、本当に必要か考えてみない？",
        "vi": "Hay là mình thử dùng dịch vụ thuê xe chia sẻ (Car Sharing) vào cuối tuần trước xem có thực sự cần không nhé?"
      }
    ]
  },
  {
    "id": "kaiwa_2_5",
    "tier": "N3A",
    "week": 2,
    "day": 5,
    "code": "N3A • Tuần 2 - Ngày 5",
    "level": "N3A",
    "topic": "Giao thông & Ra sân bay",
    "titleJa": "車に乗りましょう②",
    "titleVi": "Kể chuyện tắc đường & Nhờ bạn chở ra sân bay",
    "grammar": "〜というより、〜というと、〜といっても",
    "vocab": "渋滞、回り道、ナビアプリ、空港、荷物の数",
    "goalVi": "Dùng 〜というより・〜といっても diễn đạt sinh động tình huống tắc đường và hẹn giờ nhờ bạn đưa ra sân bay.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "今朝、通勤途中にひどい渋滞に巻き込まれ、回り道をしても遅れそうになりました。その体験を同僚に話しましょう。",
        "roleBJa": "あなたは同僚です。話を聞いて共感し、渋滞情報が分かるナビアプリや早めの出発を勧めましょう。",
        "roleAVi": "Sáng đi làm đường tắc nên đi đường vòng nhưng vẫn kẹt cứng, kể lại với đồng nghiệp.",
        "roleBVi": "Lắng nghe và gợi ý dùng app dẫn đường cập nhật kẹt xe thời gian thực hoặc xuất phát sớm hơn 15 phút."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "明日ベトナムへ一時帰国しますが、スーツケースが重くて大変です。車を持っている友達のBさんに空港まで送ってもらえるか頼みましょう。",
        "roleBJa": "あなたは友達です。フライト時間・出発時刻・荷物の数を確認し、快く引き受けましょう。",
        "roleAVi": "Ngày mai bay về Việt Nam, hành lý nhiều nên nhờ bạn B có xe chở ra sân bay.",
        "roleBVi": "Xác nhận giờ bay, giờ đón và số lượng va-li để sắp xếp cốp xe."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "明日ベトナムへ一時帰国するんだけど、スーツケースが2つもあって…。よかったら空港まで送ってもらえないかな。",
        "vi": "Ngày mai mình về Việt Nam chơi, mà có tận 2 cái va-li nặng... Nếu tiện bạn chở mình ra sân bay được không?"
      },
      {
        "speaker": "B",
        "ja": "いいよ！朝早いといっても何時の便なの？",
        "vi": "Được chứ! Bảo là sáng sớm nhưng chuyến bay mấy giờ thế?"
      },
      {
        "speaker": "A",
        "ja": "午前10時発だから、7時半ごろ家を出たいんだ。ガソリン代と高速代はちゃんと払うね。",
        "vi": "10 giờ sáng bay nên khoảng 7 rưỡi mình muốn xuất phát. Tiền xăng và phí cao tốc để mình gửi đầy đủ nhé."
      },
      {
        "speaker": "B",
        "ja": "わかった、7時20分には家の前に着くように行くね。パスポートと在留カード、忘れないようにね！",
        "vi": "Ok, 7 giờ 20 mình sẽ có mặt trước nhà bạn. Nhớ đừng quên hộ chiếu với thẻ cư trú nhé!"
      }
    ]
  },
  {
    "id": "kaiwa_2_6",
    "tier": "N3A",
    "week": 2,
    "day": 6,
    "code": "N3A • Tuần 2 - Ngày 6",
    "level": "N3A",
    "topic": "Văn hóa ăn uống",
    "titleJa": "食べてごらん",
    "titleVi": "Hướng dẫn ăn Sashimi & Khéo léo từ chối rượu",
    "grammar": "〜てごらん、〜ように言う、命令形と、Vるなと、Vてくれと",
    "vocab": "刺身、わさび、醤油、ノンアルコール、体質",
    "goalVi": "Hướng dẫn bạn mới ăn món Nhật (sashimi) và từ chối rượu bia lịch sự theo văn hóa Nhật hiện đại (tôn trọng người không uống rượu — アルハラ防止).",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "日本へ来て初めて刺身を食べます。わさびや醤油のおいしい食べ方を日本人の友達に聞きましょう。",
        "roleBJa": "あなたは日本人の友達です。刺身にわさびを少し乗せて醤油をつけるなど、おいしく食べるコツを丁寧に教えましょう。",
        "roleAVi": "Mới sang Nhật chưa từng ăn Sashimi, hỏi bạn Nhật cách ăn ngon với nước tương và wasabi.",
        "roleBVi": "Giải thích nhẹ nhàng cách chấm Sashimi (không hòa tan hết wasabi vào nước tương nếu muốn giữ hương thơm)."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "久しぶりに友達とお酒の席に行きましたが、あなたはお酒が苦手です。相手の気分を害さずに上手に断りましょう。",
        "roleBJa": "あなたは友達です。お酒を勧めますが、Aさんが苦手だと分かったらすぐノンアルコールやソフトドリンクを提案しましょう。",
        "roleAVi": "Lâu ngày đi ăn cùng bạn B, B rủ uống rượu nhưng bạn không thích/không uống được rượu. Từ chối khéo léo.",
        "roleBVi": "Rủ uống nhưng khi biết A không uống được thì vui vẻ gợi ý đồ uống không cồn (ノンアルコール・ソフトドリンク)."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "日本に来て初めて刺身を食べるんだけど、どうやって食べたら美味しいの？",
        "vi": "Sang Nhật lần đầu mình ăn Sashimi, ăn thế nào thì ngon nhất nhỉ?"
      },
      {
        "speaker": "B",
        "ja": "わさびを少しだけ刺身の上にのせて、醤油をちょっとつけて食べてごらん。",
        "vi": "Bạn đặt một chút wasabi lên miếng sashimi, rồi chấm nhẹ nước tương ăn thử xem."
      },
      {
        "speaker": "A",
        "ja": "わあ、思ったよりさっぱりして美味しい！ところで、飲み物はお茶でもいい？実はお酒が弱くて…。",
        "vi": "Ồ, thanh mát và ngon hơn mình tưởng! Mà đồ uống mình gọi trà được không? Thật ra mình không uống được rượu..."
      },
      {
        "speaker": "B",
        "ja": "もちろん！最近はノンアルコールも種類が多いから、好きなものを飲もうよ。",
        "vi": "Tất nhiên rồi! Dạo này đồ uống không cồn cũng nhiều loại lắm, cứ gọi món bạn thích nhé."
      }
    ]
  },
  {
    "id": "kaiwa_2_7",
    "tier": "N3A",
    "week": 2,
    "day": 7,
    "code": "N3A • Tuần 2 - Ngày 7",
    "level": "N3A",
    "topic": "Thuyết trình Tuần 2",
    "titleJa": "発表会②：私の出身地",
    "titleVi": "Thuyết trình: Giới thiệu quê hương của bạn",
    "grammar": "Tổng hợp ngữ pháp Tuần 2 (〜について・〜によれば・〜といっても)",
    "vocab": "出身地、名物、観光地、四季、交通、温かい人々",
    "goalVi": "Thuyết trình 2–3 phút giới thiệu quê hương Việt Nam với bạn bè/đồng nghiệp Nhật Bản.",
    "roleplays": [
      {
        "title": "発表会テーマ",
        "roleAJa": "「私の出身地」について2〜3分で発表しましょう（場所、名物料理、観光スポット、おすすめの季節など）。",
        "roleBJa": "発表を聞いて、興味を持った点について質問しましょう。",
        "roleAVi": "Giới thiệu quê hương của bạn (vị trí địa lý, đặc sản, cảnh đẹp, thời điểm du lịch lý tưởng).",
        "roleBVi": "Nghe và hỏi thêm về cách di chuyển hoặc món ăn nổi tiếng ở quê hương của A."
      }
    ],
    "dialogue": [
      {
        "speaker": "Người thuyết trình",
        "ja": "今日は私の出身地であるダナンについて紹介します。ベトナムの中部にある海がとてもきれいな街です。",
        "vi": "Hôm nay mình xin giới thiệu về quê hương Đà Nẵng của mình. Đây là thành phố biển rất đẹp ở miền Trung Việt Nam."
      },
      {
        "speaker": "Người thuyết trình",
        "ja": "観光地といっても、美しいビーチだけでなく、夜はライトアップされたドラゴンブリッジや美味しい海鮮料理も楽しめます。",
        "vi": "Nói là thành phố du lịch nhưng không chỉ có biển đẹp mà buổi tối còn có Cầu Rồng lên đèn và hải sản rất ngon."
      },
      {
        "speaker": "Người thuyết trình",
        "ja": "日本から直行便もあるので、もしベトナムへ旅行する機会があれば、ぜひ遊びに来てください！",
        "vi": "Từ Nhật có chuyến bay thẳng nên nếu có dịp du lịch Việt Nam, mọi người nhất định hãy ghé chơi nhé!"
      },
      {
        "speaker": "Bạn cùng lớp",
        "ja": "素敵ですね！旅行に行くなら何月ごろが一番おすすめですか。",
        "vi": "Tuyệt quá! Nếu đi du lịch thì khoảng tháng mấy là đẹp nhất vậy?"
      }
    ]
  },
  {
    "id": "kaiwa_3_1",
    "tier": "N3B",
    "week": 3,
    "day": 1,
    "code": "N3B • Tuần 3 - Ngày 1",
    "level": "N3B",
    "topic": "Quan hệ & Kết hôn",
    "titleJa": "好きなタイプ、理想の結婚相手",
    "titleVi": "Mẫu người yêu & Bạn đời lý tưởng",
    "grammar": "Vても、どんなに…でも、Vずに",
    "vocab": "人間関係、結婚、付き合う、価値観、思いやり、共働き",
    "goalVi": "Tâm sự tự nhiên về tiêu chuẩn bạn đời (chú trọng chia sẻ việc nhà, giá trị sống tương đồng — xu hướng hiện đại tại Nhật).",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "週末に友達を家に招いて食事をしています。お互い独身なので、好きなタイプや理想の結婚相手について語り合いましょう。",
        "roleBJa": "あなたは招かれた友達です。料理の感想を伝えながら、結婚観や共働き・家事分担についての考えを話しましょう。",
        "roleAVi": "Cuối tuần mời bạn đến nhà ăn cơm, cả hai đều độc thân nên trò chuyện sôi nổi về mẫu người lý tưởng.",
        "roleBVi": "Được mời đến nhà A chơi, vừa thưởng thức bữa ăn vừa chia sẻ quan điểm về tình yêu và hôn nhân."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "今日は来てくれてありがとう！ところで、Bさんはどんな人が理想の結婚相手？",
        "vi": "Cảm ơn hôm nay đã qua chơi nhé! Mà B ơi, mẫu người bạn đời lý tưởng của bạn là người thế nào?"
      },
      {
        "speaker": "B",
        "ja": "うーん、どんなに忙しくても、ちゃんと話し合える人がいいな。お互いの価値観を大事にしたいんだ。",
        "vi": "Ừm, dù bận rộn đến đâu cũng chịu ngồi lắng nghe và trao đổi cùng nhau. Mình muốn tôn trọng giá trị sống của nhau."
      },
      {
        "speaker": "A",
        "ja": "わかる！見た目より、無理をせずに自然体でいられる相手が一番だよね。",
        "vi": "Hiểu luôn! Hơn cả ngoại hình, ở bên ai mà không phải gồng mình, cứ tự nhiên thoải mái mới là nhất nhỉ."
      },
      {
        "speaker": "B",
        "ja": "本当にそうだね。最近は共働きが普通だから、家事も協力し合える人がいいな。",
        "vi": "Đúng thật đấy. Giờ cả hai vợ chồng cùng đi làm là chuyện bình thường nên người biết chia sẻ việc nhà là tuyệt nhất."
      }
    ]
  },
  {
    "id": "kaiwa_3_2",
    "tier": "N3B",
    "week": 3,
    "day": 2,
    "code": "N3B • Tuần 3 - Ngày 2",
    "level": "N3B",
    "topic": "Nhịp sống & Lịch học",
    "titleJa": "私の一日",
    "titleVi": "Sắp xếp lịch học tiếng Nhật cùng bạn",
    "grammar": "〜として、〜にしては、〜にしても、〜としたら",
    "vocab": "日常生活、スケジュール、シフト、オンライン勉強会",
    "goalVi": "Trao đổi lịch sinh hoạt/lịch làm việc (シフト) để hẹn giờ cùng ôn thi tiếng Nhật trực tiếp hoặc online.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "一人で日本語を勉強するとなかなか続かないので、友達のBさんを誘って毎週の勉強会を提案しましょう。",
        "roleBJa": "あなたは留学生です。授業やアルバイトのシフトを伝えながら、オンラインやカフェで無理なく続けられる時間帯を決めましょう。",
        "roleAVi": "Bạn là thực tập sinh/kỹ năng đặc định, muốn rủ bạn B (du học sinh) lập nhóm học tiếng Nhật cố định hằng tuần.",
        "roleBVi": "Bạn là du học sinh, chia sẻ lịch học ở trường và lịch làm thêm để chọn khung giờ phù hợp (ví dụ 21:00 online)."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "今度の日曜から、一緒にN3の勉強会をしない？一人だとなかなか続かなくて。",
        "vi": "Từ Chủ nhật này tụi mình lập nhóm học N3 chung nhé? Học một mình mãi khó duy trì quá."
      },
      {
        "speaker": "B",
        "ja": "いいね！ただ、アルバイトのシフトがあるから、平日の夜9時以降か日曜の午前中なら空いてるよ。",
        "vi": "Hay đấy! Chỉ là mình có lịch ca làm thêm nên tối ngày thường sau 9 giờ hoặc sáng Chủ nhật thì rảnh nhé."
      },
      {
        "speaker": "A",
        "ja": "じゃあ、平日はオンラインで30分単語テストをして、日曜はカフェで会話練習にするのはどう？",
        "vi": "Vậy ngày thường mình học online 30 phút dò từ vựng, còn Chủ nhật ra quán cà phê luyện hội thoại nhé?"
      },
      {
        "speaker": "B",
        "ja": "それなら無理なく続けられそうだね！来週から始めよう。",
        "vi": "Như vậy thì có vẻ duy trì nhẹ nhàng được đấy! Bắt đầu từ tuần sau luôn nhé."
      }
    ]
  },
  {
    "id": "kaiwa_3_3",
    "tier": "N3B",
    "week": 3,
    "day": 3,
    "code": "N3B • Tuần 3 - Ngày 3",
    "level": "N3B",
    "topic": "Mua sắm cuối tuần",
    "titleJa": "買い物に行きましょう",
    "titleVi": "Chọn quần áo & Đổi size tại cửa hàng",
    "grammar": "Kính ngữ mua sắm & Cách nhờ đổi trả lịch sự",
    "vocab": "試着、サイズ交換、レシート、タグ、免税、キャッシュレス",
    "goalVi": "Tự tin trao đổi với nhân viên cửa hàng quần áo (UNIQLO, GU...) khi thử đồ và đổi size (cần giữ hóa đơn & mác áo).",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "洋服屋でコートを探していますが、種類が多くて迷っています。店員に予算や好みを伝えて相談しましょう。",
        "roleBJa": "あなたは店員です。用途（仕事用か普段用か）や好みの色を伺い、おすすめの商品と試着を案内しましょう。",
        "roleAVi": "Ở cửa hàng quần áo đang phân vân giữa nhiều kiểu áo khoác, nhờ nhân viên tư vấn.",
        "roleBVi": "Bạn là nhân viên bán hàng. Hỏi nhu cầu (đi làm/đi chơi, màu sắc, ngân sách) và giới thiệu mẫu phù hợp."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "昨日買ったコートが家で着てみると大きすぎました。レシートとタグがついた商品を持ってサイズ交換をお願いしましょう。",
        "roleBJa": "あなたは店員です。レシートとタグを確認し、在庫を調べて丁寧に対応しましょう。",
        "roleAVi": "Mua áo khoác không thử trước nên bị rộng quá, mang hóa đơn và áo còn nguyên mác đến nhờ đổi size.",
        "roleBVi": "Kiểm tra hóa đơn/mác áo, tra tồn kho size nhỏ hơn và hỗ trợ đổi hàng chu đáo."
      }
    ],
    "dialogue": [
      {
        "speaker": "A (Khách)",
        "ja": "すみません、昨日こちらで買ったコートなんですが、家で着てみたら少し大きくて…。Mサイズに交換できますか。",
        "vi": "Xin lỗi, chiếc áo khoác tôi mua hôm qua ở đây về mặc thử thấy hơi rộng... Có thể đổi sang size M được không ạ?"
      },
      {
        "speaker": "B (Nhân viên)",
        "ja": "かしこまりました。レシートと商品はお持ちでしょうか。タグがついたままでしたら交換可能です。",
        "vi": "Vâng ạ. Quý khách có mang theo hóa đơn và sản phẩm không ạ? Nếu vẫn còn nguyên mác thì có thể đổi được ạ."
      },
      {
        "speaker": "A (Khách)",
        "ja": "はい、レシートもタグもそのままあります。お願いします。",
        "vi": "Vâng, cả hóa đơn và mác áo vẫn còn nguyên đây ạ. Nhờ bạn nhé."
      },
      {
        "speaker": "B (Nhân viên)",
        "ja": "確認いたしました。ただいまMサイズの在庫をお持ちしますので、ぜひご試着なさってください。",
        "vi": "Tôi đã kiểm tra xong ạ. Ngay bây giờ tôi lấy size M ra, mời quý khách mặc thử trước nhé."
      }
    ]
  },
  {
    "id": "kaiwa_3_4",
    "tier": "N3B",
    "week": 3,
    "day": 4,
    "code": "N3B • Tuần 3 - Ngày 4",
    "level": "N3B",
    "topic": "Đặt bàn & Ẩm thực",
    "titleJa": "食事に行きましょう",
    "titleVi": "Đặt bàn nhà hàng Yakiniku & Giới thiệu món Á",
    "grammar": "Kính ngữ đặt bàn & Hỏi khẩu vị / dị ứng thực phẩm",
    "vocab": "予約、焼肉、食べ放題、アレルギー、パクチー、コース",
    "goalVi": "Gọi điện đặt bàn nhà hàng chuẩn Nhật và giới thiệu ẩm thực Việt/Á có hỏi trước về dị ứng hoặc rau mùi (パクチー).",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "来週の木曜日に焼肉屋へ行くため、電話で4名の予約をしましょう（時間、コース、禁煙席など）。",
        "roleBJa": "あなたはお店のスタッフです。日時・人数・お名前・お電話番号を確認して予約を承りましょう。",
        "roleAVi": "Gọi điện đặt bàn quán thịt nướng Yakiniku vào thứ 5 tuần sau (số người, giờ, phòng riêng/cấm hút thuốc).",
        "roleBVi": "Bạn là nhân viên lễ tân nhà hàng. Xác nhận ngày giờ, số người, tên và số điện thoại liên hệ."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "日本人のクラスメートをベトナム料理店に誘い、辛いものやパクチーが大丈夫か聞きましょう。",
        "roleBJa": "あなたはクラスメートです。自分の好みを伝え、食べてみたい料理について質問しましょう。",
        "roleAVi": "Rủ bạn cùng lớp người Nhật đi ăn món Việt/châu Á, hỏi xem bạn có ăn được đồ cay hoặc rau mùi không.",
        "roleBVi": "Chia sẻ sở thích ăn uống và rất hứng thú muốn thử món A giới thiệu."
      }
    ],
    "dialogue": [
      {
        "speaker": "B (Nhân viên)",
        "ja": "お電話ありがとうございます。焼肉「さくら」でございます。",
        "vi": "Cảm ơn quý khách đã gọi điện. Đây là nhà hàng thịt nướng Sakura ạ."
      },
      {
        "speaker": "A (Khách)",
        "ja": "来週の木曜日、夜7時に4名で予約をお願いしたいのですが、空いていますか。",
        "vi": "Tôi muốn đặt bàn cho 4 người vào 7 giờ tối thứ Năm tuần sau, không biết còn chỗ không ạ?"
      },
      {
        "speaker": "B (Nhân viên)",
        "ja": "はい、お席をご用意できます。お料理は食べ放題コースになさいますか、当日ご注文されますか。",
        "vi": "Vâng, chúng tôi có bàn ạ. Quý khách chọn gói buffet hay đến nơi gọi món ạ?"
      },
      {
        "speaker": "A (Khách)",
        "ja": "当日タブレットで注文します。名前はグエンと申します。よろしくお願いします。",
        "vi": "Đến nơi chúng tôi sẽ gọi trên máy tính bảng ạ. Tôi tên là Nguyễn. Nhờ anh/chị nhé."
      }
    ]
  },
  {
    "id": "kaiwa_3_5",
    "tier": "N3B",
    "week": 3,
    "day": 5,
    "code": "N3B • Tuần 3 - Ngày 5",
    "level": "N3B",
    "topic": "Tiệc công ty & Tiệc chia tay",
    "titleJa": "飲み会①",
    "titleVi": "Xử lý sự cố tiệc nhậu & Mời dự tiệc chia tay",
    "grammar": "〜通り、〜まま、〜ぱなし、〜きり",
    "vocab": "酔っぱらう、謝罪、送別会、技能実習・特定技能、思い出",
    "goalVi": "Biết cách xử lý khủng hoảng khi lỡ lời lúc say ở tiệc công ty và mời đồng nghiệp dự tiệc chia tay trước khi về nước/chuyển việc.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "昨日の会社の飲み会で飲みすぎてしまい、上司に失礼なことを言ってしまいました。どうすべきか友達に相談しましょう。",
        "roleBJa": "あなたは友達です。今日出社したらすぐ誠実に謝罪するのが一番良いとアドバイスしましょう。",
        "roleAVi": "Hôm qua ở tiệc công ty uống quá chén nên lỡ to tiếng với quản lý. Tâm sự lo lắng và xin lời khuyên bạn B.",
        "roleBVi": "Khuyên A hôm nay đến công ty chủ động xin lỗi chân thành ngay từ đầu giờ và rút kinh nghiệm."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "来月で今の職場を離れることになりました。お世話になった同僚を週末の送別会に誘いましょう。",
        "roleBJa": "あなたは同僚です。寂しい気持ちと感謝を伝え、日時・場所を確認して参加を約束しましょう。",
        "roleAVi": "Tháng sau hoàn thành kỳ thực tập/công việc và chuẩn bị về nước (hoặc chuyển sang Kỹ năng đặc định ở tỉnh khác), mời đồng nghiệp dự tiệc chia tay.",
        "roleBVi": "Vui vẻ nhận lời, hỏi thời gian địa điểm và gửi lời chúc tốt đẹp."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "来月で今の職場を卒業することになったので、よかったら週末の送別会に来てくれませんか。",
        "vi": "Tháng sau mình kết thúc công việc ở đây rồi, nếu tiện cuối tuần bạn đến dự tiệc chia tay cùng mọi người nhé?"
      },
      {
        "speaker": "B",
        "ja": "もうそんな時期なんだね、寂しくなるよ。もちろん参加するよ！場所と時間はもう決まった？",
        "vi": "Đã đến lúc đó rồi cơ à, buồn quá. Tất nhiên mình sẽ tham gia! Địa điểm với thời gian chốt chưa?"
      },
      {
        "speaker": "A",
        "ja": "土曜日の夜6時から駅前の居酒屋を予約しました。LINEグループに地図を送っておきますね。",
        "vi": "Mình đặt quán Izakaya trước ga lúc 6 giờ tối thứ Bảy rồi. Mình sẽ gửi bản đồ vào nhóm LINE nhé."
      },
      {
        "speaker": "B",
        "ja": "わかった！今まで本当にありがとう。当日はゆっくり思い出話をしようね。",
        "vi": "Ok! Cảm ơn bạn suốt thời gian qua nhé. Hôm đó mình cùng ôn lại kỷ niệm thật vui nhé."
      }
    ]
  },
  {
    "id": "kaiwa_3_6",
    "tier": "N3B",
    "week": 3,
    "day": 6,
    "code": "N3B • Tuần 3 - Ngày 6",
    "level": "N3B",
    "topic": "Ứng xử & Đời sống Nhật",
    "titleJa": "飲み会②・日本の生活",
    "titleVi": "Ứng xử khi được sếp mời ăn & Chia sẻ đời sống Nhật",
    "grammar": "〜がらないで、〜てほしい、〜ふりをする",
    "vocab": "おごってもらう、お会計、割り勘、円安、物価、特定技能",
    "goalVi": "Hiểu phép lịch sự khi được cấp trên mời cơm và chia sẻ thực tế cuộc sống tại Nhật hiện nay (tỷ giá, vật giá, cơ hội làm việc).",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "上司にランチをごちそうになることになりました。お会計のとき財布を出すべきか、日本のマナーを友達に聞きましょう。",
        "roleBJa": "あなたは友達です。一度は支払う意思を見せ、ごちそうになった後は丁寧に「ごちそうさまでした」と感謝を伝えるマナーを教えましょう。",
        "roleAVi": "Được quản lý mời ăn trưa, băn khoăn lúc tính tiền có nên lấy ví tỏ ý trả phần mình hay không. Hỏi ý kiến bạn B.",
        "roleBVi": "Giải thích văn hóa ứng xử tinh tế tại Nhật: tỏ ý muốn trả một lần rồi cảm ơn lịch sự 「ごちそうさまでした」."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "日本で働いています。これから日本へ来たいと考えているベトナムの友達に、最近の物価や生活の実情を伝えましょう。",
        "roleBJa": "あなたはベトナムにいる友達です。給料・生活費・来日前に準備すべき日本語力について質問しましょう。",
        "roleAVi": "Bạn đang làm việc tại Nhật, bạn B ở Việt Nam muốn sang Nhật nên hỏi thực tế cuộc sống, lương và chi phí hiện nay.",
        "roleBVi": "Hỏi về công việc, chi phí sinh hoạt, tiếng Nhật cần chuẩn bị trước khi sang."
      }
    ],
    "dialogue": [
      {
        "speaker": "B",
        "ja": "今度日本へ働きに行きたいんだけど、最近の日本の生活って実際どう？",
        "vi": "Sắp tới mình muốn sang Nhật làm việc, mà cuộc sống ở Nhật dạo này thực tế thế nào hả bạn?"
      },
      {
        "speaker": "A",
        "ja": "仕事は大変だけど、生活環境は安全で便利だよ。ただ、最近は物価が上がっているから自炊して節約している人が多いかな。",
        "vi": "Công việc thì vất vả thật nhưng môi trường sống an toàn và tiện lợi. Chỉ là dạo này vật giá tăng nên nhiều người tự nấu ăn để tiết kiệm."
      },
      {
        "speaker": "B",
        "ja": "なるほど。日本へ行く前に、一番準備しておいてほしいことって何？",
        "vi": "Ra vậy. Trước khi sang Nhật, điều quan trọng nhất bạn khuyên mình nên chuẩn bị là gì?"
      },
      {
        "speaker": "A",
        "ja": "やっぱり日本語の会話力だね。簡単なことでも自分の言葉で伝えられると、職場の人ともすぐ仲良くなれるよ。",
        "vi": "Chắc chắn là khả năng giao tiếp tiếng Nhật đấy. Dù chuyện nhỏ nhưng nói được bằng lời của mình thì sẽ nhanh thân với đồng nghiệp lắm."
      }
    ]
  },
  {
    "id": "kaiwa_4_1",
    "tier": "N3B",
    "week": 4,
    "day": 1,
    "code": "N3B • Tuần 4 - Ngày 1",
    "level": "N3B",
    "topic": "Trường học & Học tập",
    "titleJa": "学校へ行きましょう",
    "titleVi": "Giải thích việc nghỉ học & Cân bằng học – làm thêm",
    "grammar": "〜にとって、〜わりには、〜くせに、〜なんか",
    "vocab": "授業をサボる、成績、アルバイト、出席率、ビザ更新",
    "goalVi": "Trao đổi thẳng thắn về việc học, tỷ lệ chuyên cần (rất quan trọng khi gia hạn visa du học tại Nhật) và cân đối giờ làm thêm.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "最近、授業を休みがちになり、先生から母親に連絡がいってしまいました。理由を説明して、これから頑張ることを約束しましょう。",
        "roleBJa": "あなたはAさんの母親です。頭ごなしに叱るのではなく、理由を丁寧に聞いて一緒に解決策を考えましょう。",
        "roleAVi": "Học sinh hay bỏ tiết, cô giáo báo cho phụ huynh. Giải thích lý do với mẹ và hứa khắc phục.",
        "roleBVi": "Bạn là mẹ. Hỏi rõ nguyên nhân con chán học để cùng tìm cách tháo gỡ thay vì chỉ mắng."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "あなたは先生です。最近、授業中に眠そうで成績も下がっている留学生Bさんに声をかけて状況を聞きましょう。",
        "roleBJa": "あなたは留学生です。夜のアルバイトを入れすぎたことを謝り、出席率と勉強を最優先にすると約束しましょう。",
        "roleAVi": "Bạn là giáo viên, nhắc nhở học viên B dạo này mệt mỏi, không tập trung và điểm số giảm.",
        "roleBVi": "Xin lỗi thầy/cô vì gần đây làm thêm nhiều ca tối quá sức, hứa giảm giờ làm để đảm bảo chuyên cần và học tập."
      }
    ],
    "dialogue": [
      {
        "speaker": "A (Giáo viên)",
        "ja": "Bさん、最近授業中にとても眠そうですね。テストの成績も少し下がってきていますが、何かありましたか。",
        "vi": "Em B ơi, dạo này trong giờ học trông em buồn ngủ lắm. Điểm kiểm tra cũng hơi giảm xuống, có chuyện gì thế em?"
      },
      {
        "speaker": "B (Học viên)",
        "ja": "先生、すみません。最近夜のアルバイトのシフトが増えてしまって、寝不足で集中できませんでした。",
        "vi": "Em xin lỗi thầy/cô ạ. Dạo này ca làm thêm buổi tối tăng lên nên em thiếu ngủ, không tập trung được ạ."
      },
      {
        "speaker": "A (Giáo viên)",
        "ja": "留学生にとって、勉強と出席率が一番大切ですよ。出席率が下がるとビザの更新にも影響しますから。",
        "vi": "Đối với du học sinh, việc học và tỷ lệ chuyên cần là quan trọng nhất đấy. Chuyên cần giảm sẽ ảnh hưởng cả đến việc gia hạn visa đó."
      },
      {
        "speaker": "B (Học viên)",
        "ja": "はい、よく分かりました。今月からアルバイトの時間を減らして、授業にしっかり集中するようにします。",
        "vi": "Vâng, em hiểu rõ rồi ạ. Từ tháng này em sẽ giảm giờ làm thêm để tập trung học thật tốt ạ."
      }
    ]
  },
  {
    "id": "kaiwa_4_2",
    "tier": "N3B",
    "week": 4,
    "day": 2,
    "code": "N3B • Tuần 4 - Ngày 2",
    "level": "N3B",
    "topic": "Chúc mừng & Thay đổi kế hoạch",
    "titleJa": "学校へ行きましょう②",
    "titleVi": "Tiệc mừng đỗ JLPT & Đổi lịch hẹn khi trời mưa",
    "grammar": "〜おかげで、〜せいで、〜かわりに、〜にかわって",
    "vocab": "合格祝い、奨学金、天気予報、屋内スポット、水族館",
    "goalVi": "Sử dụng chuẩn xác 〜おかげで (nhờ có) vs 〜せいで (tại vì) và đề xuất phương án thay thế (〜かわりに).",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "JLPTに合格し奨学金も決まりました。勉強を手伝ってくれた友達にお礼のお祝いランチを提案しましょう。",
        "roleBJa": "あなたは友達です。合格を心から祝い、都合の良い日程とお店を一緒に決めましょう。",
        "roleAVi": "Vừa đỗ JLPT và nhận học bổng, muốn hẹn bạn đi ăn mừng và cảm ơn bạn đã giúp ôn thi.",
        "roleBVi": "Chúc mừng A và cùng bàn ngày giờ, địa điểm tổ chức tiệc chúc mừng."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "明日公園へデートに行く予定ですが、雨の予報になりました。代わりに屋内で楽しめる場所を恋人に提案しましょう。",
        "roleBJa": "あなたは恋人です。水族館や駅ビルのカフェなど、雨でも楽しく過ごせるプランを一緒に決めましょう。",
        "roleAVi": "Ngày mai hẹn đi công viên nhưng dự báo có mưa, bàn với người yêu đổi sang điểm trong nhà.",
        "roleBVi": "Cùng A chọn phương án thay thế như thủy cung, bảo tàng hoặc trung tâm thương mại."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "聞いて！今月のJLPTに合格したよ！Bさんが毎回会話練習に付き合ってくれたおかげだよ。",
        "vi": "Nghe này! Mình đỗ JLPT đợt này rồi! Nhờ có B buổi nào cũng luyện hội thoại cùng mình đấy."
      },
      {
        "speaker": "B",
        "ja": "本当におめでとう！毎日コツコツ頑張っていたからね。",
        "vi": "Chúc mừng bạn thật nhiều nhé! Vì ngày nào bạn cũng kiên trì cố gắng mà."
      },
      {
        "speaker": "A",
        "ja": "お礼に今度お祝いランチをごちそうしたいんだけど、今週の土曜日は空いてる？",
        "vi": "Để cảm ơn mình muốn mời bạn một bữa trưa ăn mừng, thứ Bảy tuần này bạn rảnh không?"
      },
      {
        "speaker": "B",
        "ja": "ありがとう！土曜日は雨の予報だから、外を歩くかわりに駅ビルのレストランでゆっくり話そうか。",
        "vi": "Cảm ơn nhé! Thứ Bảy dự báo có mưa nên thay vì đi bộ ngoài trời mình vào nhà hàng trong tòa nhà ga nói chuyện thoải mái nhé."
      }
    ]
  },
  {
    "id": "kaiwa_4_3",
    "tier": "N3B",
    "week": 4,
    "day": 3,
    "code": "N3B • Tuần 4 - Ngày 3",
    "level": "N3B",
    "topic": "Hùng biện & Ôn thi",
    "titleJa": "テストとスピーチ大会",
    "titleVi": "Nhờ thầy sửa bài hùng biện & Động viên sau kỳ thi",
    "grammar": "〜くらい／ほど、〜ば〜ほど、〜くらい〜はない",
    "vocab": "スピーチ大会、聞き直す、結果、ついていない、暗記する、テストに出る問題",
    "goalVi": "Trao đổi sửa bài viết/bài nói với giáo viên và động viên bạn cùng lớp vượt qua kết quả thi chưa như ý.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "来月のスピーチ大会に向けて原稿を書きました。不自然な表現や発音をチェックしてほしいと先生に頼みましょう。",
        "roleBJa": "あなたは先生です。良い点を褒めつつ、より自然な言い回しと話すスピードについてアドバイスしましょう。",
        "roleAVi": "Tháng sau thi hùng biện tiếng Nhật, mang bài viết nhờ giáo viên góp ý ngữ pháp và cách diễn đạt tự nhiên.",
        "roleBVi": "Bạn là giáo viên. Khen ý tưởng hay, chỉ ra chỗ cần sửa và hướng dẫn cách ngắt nghỉ khi nói."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "昨日の模擬テストの結果が悪くて落ち込んでいます。クラスメートに気持ちを打ち明けましょう。",
        "roleBJa": "あなたはクラスメートです。本番前に弱点が分かって良かったと励まし、一緒に復習しようと誘いましょう。",
        "roleAVi": "Hôm qua thi thử điểm không tốt nên buồn chán, tâm sự với bạn cùng lớp.",
        "roleBVi": "Động viên A và rủ cùng ôn lại các dạng bài hay ra thi cho đợt tới."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "昨日の模擬テスト、全然いい点数が取れなくて落ち込んでるんだ…。こんなに悔しいことはないよ。",
        "vi": "Bài thi thử hôm qua mình làm điểm thấp quá nên buồn ghê... Chẳng có gì tiếc nuối bằng chuyện này."
      },
      {
        "speaker": "B",
        "ja": "そんなに落ち込まないで。本番の前に苦手なところが分かったと思えば、むしろプラスだよ。",
        "vi": "Đừng buồn quá thế. Nghĩ rằng mình phát hiện ra điểm yếu trước kỳ thi thật thì lại là điều tốt đấy."
      },
      {
        "speaker": "A",
        "ja": "そうだね。読解は練習すればするほど速く読めるようになるって先生も言ってたし。",
        "vi": "Đúng nhỉ. Thầy cũng bảo đọc hiểu càng luyện nhiều thì sẽ càng đọc nhanh hơn."
      },
      {
        "speaker": "B",
        "ja": "うん！次はいい結果が出せるように、今週から一緒に過去問を解こうよ。",
        "vi": "Ừ! Để lần sau đạt kết quả tốt, từ tuần này tụi mình cùng giải đề cũ nhé."
      }
    ]
  },
  {
    "id": "kaiwa_4_4",
    "tier": "N3B",
    "week": 4,
    "day": 4,
    "code": "N3B • Tuần 4 - Ngày 4",
    "level": "N3B",
    "topic": "Tìm việc & Chuyển việc",
    "titleJa": "仕事探し・転職の相談",
    "titleVi": "Nhờ công ty giới thiệu việc & Báo xin nghỉ việc",
    "grammar": "〜ことはない、〜ということだ、〜ことだ、どんなに〜ことか",
    "vocab": "履歴書、職務経歴書、ボーナス、交通費、在宅勤務、退職届",
    "goalVi": "Trình bày rõ nguyện vọng nghề nghiệp với nhân viên môi giới (転職エージェント) và trao đổi văn minh khi xin nghỉ việc.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "日本で就職・転職活動中です。人材紹介会社の担当者に希望職種・給与・ボーナス・交通費などの条件を伝えましょう。",
        "roleBJa": "あなたは転職エージェントです。Aさんの日本語レベルや経験を聞き、条件に合う求人を提案しましょう。",
        "roleAVi": "Đang tìm việc/chuyển việc tại Nhật, nêu rõ yêu cầu (ngành nghề, lương, thưởng, trợ cấp đi lại, chế độ nghỉ) với nhân viên giới thiệu việc làm.",
        "roleBVi": "Bạn là nhân viên tư vấn (エージェント). Lắng nghe điều kiện, hỏi về bằng cấp JLPT/kinh nghiệm và đề xuất vị trí phù hợp."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "キャリアアップのため、来月末で退職したいと考えています。上司に退職の意思と引き継ぎの計画を丁寧に伝えましょう。",
        "roleBJa": "あなたは上司です。理由を確認し、退職日や後任への引き継ぎスケジュールを話し合いましょう。",
        "roleAVi": "Bạn là nhân viên chính thức, vì lý do cá nhân/định hướng nghề nghiệp nên muốn báo cấp trên xin nghỉ việc vào tháng tới.",
        "roleBVi": "Bạn là cấp trên. Hỏi lý do, trao đổi thời điểm bàn giao công việc (引き継ぎ) theo quy định."
      }
    ],
    "dialogue": [
      {
        "speaker": "B (Tư vấn viên)",
        "ja": "本日はご相談ありがとうございます。ご希望の職種や条件を教えていただけますか。",
        "vi": "Cảm ơn bạn đã đến tư vấn hôm nay. Bạn cho biết ngành nghề và điều kiện mong muốn nhé."
      },
      {
        "speaker": "A (Ứng viên)",
        "ja": "はい。日本語を活かせる事務か介護の仕事を希望しています。交通費支給と賞与（ボーナス）がある職場だと嬉しいです。",
        "vi": "Vâng. Tôi mong muốn công việc văn phòng hoặc điều dưỡng có thể dùng tiếng Nhật. Nếu có hỗ trợ phí đi lại và thưởng thì rất tốt ạ."
      },
      {
        "speaker": "B (Tư vấn viên)",
        "ja": "かしこまりました。N3以上お持ちということですので、条件に合う求人がいくつかございます。",
        "vi": "Tôi hiểu rồi ạ. Vì bạn đã có từ N3 trở lên nên có khá nhiều vị trí phù hợp với điều kiện đó."
      },
      {
        "speaker": "A (Ứng viên)",
        "ja": "本当ですか！履歴書と職務経歴書を準備して、オンライン面接に挑戦したいです。",
        "vi": "Thật ạ! Tôi sẽ chuẩn bị sơ yếu lý lịch và bản mô tả kinh nghiệm để thử sức phỏng vấn trực tuyến ạ."
      }
    ]
  },
  {
    "id": "kaiwa_4_5",
    "tier": "N3B",
    "week": 4,
    "day": 5,
    "code": "N3B • Tuần 4 - Ngày 5",
    "level": "N3B",
    "topic": "Tình cảm & Tiền bạc",
    "titleJa": "告白の相談・お金の貸し借り",
    "titleVi": "Xin lời khuyên tỏ tình & Từ chối cho vay tiền khéo léo",
    "grammar": "〜だっけ、〜るしかない、〜だって、〜だもん",
    "vocab": "恥ずかしい、勇気、付き合う、プロポーズ、学費、仕送り",
    "goalVi": "Sử dụng tự nhiên ngôn ngữ thân mật với bạn bè khi xin lời khuyên tình cảm hoặc từ chối cho mượn tiền mà vẫn giữ hòa khí.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "来週、好きな人に告白しようと思っていますが、緊張して自信がありません。親友にアドバイスを求めましょう。",
        "roleBJa": "あなたは親友です。勇気を出せるように応援し、場所や伝え方のアイデアを一緒に考えましょう。",
        "roleAVi": "Tuần sau định tỏ tình với người mình thích nhưng chưa có kinh nghiệm, nhờ bạn thân tư vấn.",
        "roleBVi": "Động viên bạn lấy hết dũng khí và gợi ý địa điểm, cách nói chân thành."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "学費の締め切りが近いのに給料日がまだで困っています。友達に少しお金を借りられないか相談しましょう。",
        "roleBJa": "あなたは友達です。今月は仕送りしたばかりで余裕がないことを正直に謝り、学校の事務局に分納・延納を相談するよう勧めましょう。",
        "roleAVi": "Du học sinh sắp đến hạn đóng học phí nhưng chưa tới ngày nhận lương làm thêm, hỏi mượn bạn B.",
        "roleBVi": "Tháng này cũng phải gửi tiền về cho gia đình nên không thể cho mượn, từ chối khéo và gợi ý A xin trường gia hạn đóng học phí (分納・延納)."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "ごめん、急に頼みづらいんだけど…。明後日が学費の締め切りなのに給料日がまだで、少し貸してもらえないかな。",
        "vi": "Xin lỗi, tự dưng mở lời hơi ngại... Ngày kia hạn đóng học phí mà chưa đến ngày lương, cậu cho mình vay tạm chút được không?"
      },
      {
        "speaker": "B",
        "ja": "うーん、力になってあげたいんだけど、今月は家族に仕送りしたばかりで本当に余裕がないんだ。ごめんね。",
        "vi": "Ừm, mình cũng muốn giúp lắm nhưng tháng này vừa gửi tiền về cho gia đình xong nên thật sự không dư đồng nào. Xin lỗi nhé."
      },
      {
        "speaker": "A",
        "ja": "そっか、無理言ってごめんね。どうしよう、学校の事務局に相談するしかないかな。",
        "vi": "Vậy à, xin lỗi đã làm khó cậu. Làm sao giờ, chắc chỉ còn cách lên văn phòng trường xin trình bày thôi nhỉ."
      },
      {
        "speaker": "B",
        "ja": "うん！早めに相談すれば支払い期限を延ばしてもらえることもあるみたいだよ。明日すぐ行ってみて。",
        "vi": "Ừ! Nghe nói báo sớm thì trường cũng hay cho gia hạn hoặc chia đợt đóng đấy. Mai cậu lên hỏi ngay xem sao."
      }
    ]
  },
  {
    "id": "kaiwa_4_6",
    "tier": "N3B",
    "week": 4,
    "day": 6,
    "code": "N3B • Tuần 4 - Ngày 6",
    "level": "N3B",
    "topic": "Y tế & Báo cáo sự cố",
    "titleJa": "歯科受診のお願い・自転車事故の報告",
    "titleVi": "Nhờ đưa đi nha sĩ & Báo cấp trên khi va chạm xe đạp",
    "grammar": "つまり、そのため（に）、その結果、なぜなら",
    "vocab": "虫歯、親知らず、我慢、法律違反、罰金、重症、軽症、怪我、骨折、自転車保険",
    "goalVi": "Diễn đạt mạch lạc nguyên nhân – kết quả khi gặp sự cố sức khỏe hoặc tai nạn xe đạp (gắn với quy định bảo hiểm xe đạp bắt buộc tại hầu hết tỉnh thành Nhật Bản từ 2020–2026).",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "日本に来たばかりで歯が激しく痛みます。日本語での説明が不安なので、会社の担当者に歯医者へ付き添ってもらえるか頼みましょう。",
        "roleBJa": "あなたは会社の担当者です。痛みの程度を聞き、保険証の持参を確認して予約・付き添いの手配をしましょう。",
        "roleAVi": "Mới sang Nhật bị đau răng khôn/sâu răng, tiếng Nhật chưa vững nên nhờ giám đốc/người phụ trách đưa đi nha khoa.",
        "roleBVi": "Hỏi mức độ đau, dặn mang thẻ bảo hiểm và sắp xếp lịch đưa A đi khám."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "自転車で通勤中、歩行者と接触事故を起こしてしまいました。すぐ上司に電話して状況を報告し、指示を仰ぎましょう。",
        "roleBJa": "あなたは上司です。相手とAさんの怪我の有無を確認し、警察（110番）への連絡と自転車保険の対応を指示しましょう。",
        "roleAVi": "Trên đường đạp xe đi làm xảy ra va chạm nhẹ với người đi bộ. Gọi điện báo ngay cho cấp trên.",
        "roleBVi": "Hướng dẫn A bình tĩnh xử lý: kiểm tra tình trạng người bị thương, gọi cảnh sát (110) lập biên bản và kiểm tra bảo hiểm xe đạp (自転車保険)."
      }
    ],
    "dialogue": [
      {
        "speaker": "A (Nhân viên)",
        "ja": "課長、申し訳ありません。今、自転車で通勤する途中に歩行者の方とぶつかってしまいました。",
        "vi": "Trưởng phòng ơi, em xin lỗi ạ. Vừa nãy trên đường đạp xe đi làm em lỡ va chạm với một người đi bộ ạ."
      },
      {
        "speaker": "B (Cấp trên)",
        "ja": "えっ、大丈夫か！？相手の方と君に怪我はないのか。",
        "vi": "Hả, có sao không?! Người kia và em có bị thương không?"
      },
      {
        "speaker": "A (Nhân viên)",
        "ja": "相手の方は転んで少し擦り傷があり、軽症のようです。私は怪我はありません。どう対応すればいいでしょうか。",
        "vi": "Người kia bị ngã trầy xước nhẹ, có vẻ bị thương nhẹ thôi ạ. Em thì không bị thương. Em nên xử lý thế nào ạ?"
      },
      {
        "speaker": "B (Cấp trên)",
        "ja": "まず相手の方に謝罪して、必ず警察（110番）に連絡しなさい。自転車保険も使うから、今から私も現場へ向かうよ。",
        "vi": "Trước hết hãy xin lỗi người ta và nhất định gọi cảnh sát (110) lập biên bản nhé. Sẽ cần dùng bảo hiểm xe đạp nữa, giờ tôi cũng ra hiện trường ngay."
      }
    ]
  },
  {
    "id": "kaiwa_4_7",
    "tier": "N3B",
    "week": 4,
    "day": 7,
    "code": "N3B • Tuần 4 - Ngày 7",
    "level": "N3B",
    "topic": "Thuyết trình Tuần 4",
    "titleJa": "発表会③：日本語を学ぶ理由と勉強法",
    "titleVi": "Thuyết trình: Lý do tiếp tục học tiếng Nhật & Phương pháp học",
    "grammar": "Tổng hợp ngữ pháp Tuần 3–4 (〜おかげで・〜ば〜ほど・そのため)",
    "vocab": "モチベーション、資格、シャドーイング、学習アプリ、目標",
    "goalVi": "Chia sẻ hành trình học tiếng Nhật, động lực vượt khó và phương pháp học hiệu quả (app, shadowing, luyện kaiwa cùng Nhất Tâm).",
    "roleplays": [
      {
        "title": "発表会テーマ",
        "roleAJa": "「日本語を学び続ける理由と自分の勉強法」について2〜3分で発表しましょう。",
        "roleBJa": "発表を聞いて、参考になった勉強法について感想や質問を伝えましょう。",
        "roleAVi": "Trình bày lý do bạn kiên trì học tiếng Nhật và phương pháp học hiệu quả nhất của riêng bạn (2–3 phút).",
        "roleBVi": "Nghe và hỏi thêm về cách duy trì động lực khi đi làm bận rộn."
      }
    ],
    "dialogue": [
      {
        "speaker": "Người thuyết trình",
        "ja": "私が日本語を勉強し続けている理由は、日本で専門資格を取り、将来も長く活躍したいからです。",
        "vi": "Lý do mình vẫn kiên trì học tiếng Nhật là vì muốn thi đậu chứng chỉ chuyên môn tại Nhật và làm việc lâu dài."
      },
      {
        "speaker": "Người thuyết trình",
        "ja": "仕事が忙しいですが、通勤時間にアプリで単語を聞き、夜はボランティア教室で会話練習をするようにしています。",
        "vi": "Tuy công việc bận rộn nhưng trên đường đi làm mình nghe từ vựng trên app, tối thì luyện hội thoại ở lớp thiện nguyện."
      },
      {
        "speaker": "Người thuyết trình",
        "ja": "日本語は使えば使うほど楽しくなります。これからも諦めずに目標に向かって頑張ります！",
        "vi": "Tiếng Nhật càng dùng nhiều lại càng thấy thú vị. Từ giờ mình sẽ không bỏ cuộc mà tiếp tục hướng tới mục tiêu!"
      },
      {
        "speaker": "Bạn cùng lớp",
        "ja": "素晴らしい習慣ですね！シャドーイングはどんな教材を使っていますか。",
        "vi": "Thói quen tuyệt vời quá! Bạn thường dùng tài liệu nào để luyện Shadowing thế?"
      }
    ]
  },
  {
    "id": "kaiwa_5_1",
    "tier": "N3C",
    "week": 5,
    "day": 1,
    "code": "N3C • Tuần 5 - Ngày 1",
    "level": "N3C",
    "topic": "Gia đình & Áp lực công việc",
    "titleJa": "家族、仕事について",
    "titleVi": "Tâm sự chuyện con biếng ăn & Áp lực công việc",
    "grammar": "〜はもちろん、〜ばかりか、〜に比べて、〜に対して",
    "vocab": "食欲、工夫する、おやつ、ストレス、サービス残業、転職、人間関係",
    "goalVi": "Biết cách đồng cảm, chia sẻ kinh nghiệm nuôi con và khuyên nhủ bạn bè khi gặp áp lực công việc.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "休憩時間に、子どもがなかなかご飯を食べてくれず悩んでいることを同僚に相談しましょう。",
        "roleBJa": "あなたは育児経験のある同僚です。無理に食べさせず、一緒に料理を楽しむ工夫などをアドバイスしましょう。",
        "roleAVi": "Giờ nghỉ giải lao tâm sự với đồng nghiệp chuyện con nhỏ biếng ăn, không tăng cân.",
        "roleBVi": "Chia sẻ kinh nghiệm thực tế (cùng con nấu ăn, trang trí món ăn thay vì ép ăn 「食べなさい」)."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "残業が多く人間関係もつらいため、転職すべきかカフェで友達に相談しましょう。",
        "roleBJa": "あなたは友達です。まず体調と心のケアを最優先にしつつ、焦らず条件を調べてみるよう助言しましょう。",
        "roleAVi": "Ngồi quán cà phê tâm sự với bạn về áp lực công việc hiện tại (lương thấp, tăng ca không lương, quan hệ đồng nghiệp).",
        "roleBVi": "Lắng nghe, phân tích xem nên trao đổi với cấp trên hay chuẩn bị kỹ năng để chuyển việc."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "実は最近、仕事がすごくしんどくて…。残業が多いばかりか、職場の人間関係もうまくいかないんだ。",
        "vi": "Thật ra dạo này công việc mệt mỏi quá... Không chỉ tăng ca nhiều mà quan hệ ở chỗ làm cũng chẳng suôn sẻ."
      },
      {
        "speaker": "B",
        "ja": "それはつらいね。体はもちろん、心まで疲れてしまう前に誰かに相談したほうがいいよ。",
        "vi": "Vậy thì khổ thật đấy. Trước khi không chỉ cơ thể mà cả tinh thần cũng kiệt sức, cậu nên trao đổi với ai đó đi."
      },
      {
        "speaker": "A",
        "ja": "前の職場に比べて給料もあまり上がらないし、転職しようか迷ってるんだ。",
        "vi": "So với chỗ làm cũ lương cũng chẳng tăng mấy, mình đang phân vân có nên chuyển việc không."
      },
      {
        "speaker": "B",
        "ja": "まずは自分の健康が一番だよ。焦らずに転職サイトで他の会社の条件を調べてみてもいいんじゃないかな。",
        "vi": "Trước hết sức khỏe của cậu là quan trọng nhất. Đừng vội, cứ thử tra điều kiện các công ty khác trên trang tuyển dụng xem sao."
      }
    ]
  },
  {
    "id": "kaiwa_5_2",
    "tier": "N3C",
    "week": 5,
    "day": 2,
    "code": "N3C • Tuần 5 - Ngày 2",
    "level": "N3C",
    "topic": "Giao tiếp với cấp trên",
    "titleJa": "上司との会話",
    "titleVi": "Xin nghỉ phép năm (有給) & Giới thiệu món Việt cho sếp",
    "grammar": "〜上げる／上がる、〜切る／切れる／切れない、〜かける、〜たてだ",
    "vocab": "有給休暇、引き継ぎ、業務、生春巻き、揚げたて、ベトナムレストラン",
    "goalVi": "Xin nghỉ phép năm (有給休暇 — luật Nhật quy định bắt buộc cho nghỉ tối thiểu 5 ngày/năm) thật chuyên nghiệp và giới thiệu món Việt với cấp trên.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "家族の用事で来月3日間の有給休暇を取りたいです。業務を事前に終わらせ引き継ぎもすることを伝えて上司に申請しましょう。",
        "roleBJa": "あなたは部長です。チームの予定を確認し、事前の引き継ぎを評価して有給休暇を承認しましょう。",
        "roleAVi": "Gặp cấp trên xin nghỉ phép năm (về quê/việc gia đình/vợ sinh con), cam kết hoàn thành và bàn giao công việc trước khi nghỉ.",
        "roleBVi": "Bạn là cấp trên. Kiểm tra lịch nhóm, nhắc hoàn thành bàn giao trước và vui vẻ duyệt phép."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "社長と一緒にベトナム料理レストランへ行きました。揚げたての料理やおすすめのメニューを紹介しましょう。",
        "roleBJa": "あなたは社長です。料理の味や食べ方について興味を持って質問しましょう。",
        "roleAVi": "Đi ăn nhà hàng Việt Nam cùng giám đốc, giới thiệu các món ngon vừa chế biến xong (作りたて・揚げたて).",
        "roleBVi": "Bạn là giám đốc. Hỏi về hương vị, cách ăn và bày tỏ sự thích thú."
      }
    ],
    "dialogue": [
      {
        "speaker": "A (Nhân viên)",
        "ja": "部長、お忙しいところ申し訳ありません。来月の15日から3日間、有給休暇を取らせていただけないでしょうか。",
        "vi": "Trưởng phòng ơi, xin lỗi làm phiền lúc anh đang bận. Từ ngày 15 tháng sau em xin phép nghỉ phép năm 3 ngày có được không ạ?"
      },
      {
        "speaker": "B (Cấp trên)",
        "ja": "家族の用事かな？チームのスケジュールを確認してみるけど、今担当している資料は間に合いそう？",
        "vi": "Việc gia đình à? Để tôi xem lại lịch nhóm nhé, nhưng bộ tài liệu em đang phụ trách có kịp tiến độ không?"
      },
      {
        "speaker": "A (Nhân viên)",
        "ja": "はい、休む前日までに必ず作り上げて、佐藤さんにも引き継ぎを済ませておきます。",
        "vi": "Vâng, trước hôm nghỉ em chắc chắn sẽ làm xong hoàn toàn và bàn giao đầy đủ cho anh Sato ạ."
      },
      {
        "speaker": "B (Cấp trên)",
        "ja": "事前にしっかり調整してくれて助かるよ。じゃあ、勤怠システムから申請を出しておいてね。",
        "vi": "Em chủ động sắp xếp trước như vậy là rất tốt. Vậy em gửi đơn trên hệ thống chấm công nhé."
      }
    ]
  },
  {
    "id": "kaiwa_5_3",
    "tier": "N3C",
    "week": 5,
    "day": 3,
    "code": "N3C • Tuần 5 - Ngày 3",
    "level": "N3C",
    "topic": "Tình yêu & Hẹn hò",
    "titleJa": "いろいろ表現しましょう（どんな人が好き？）",
    "titleVi": "Hỏi mẫu người thích & Tư vấn kết nối hẹn hò",
    "grammar": "〜たらいいなあ、〜といいのに",
    "vocab": "結婚式、招待状、催促、プレッシャー、ユーモア、マッチングアプリ、結婚相談所",
    "goalVi": "Bày tỏ mong ước nhẹ nhàng về tình cảm, giải tỏa áp lực bị gia đình giục cưới và trao đổi về hình thức kết nối hẹn hò hiện đại tại Nhật.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "来月結婚するため、親友に招待状を渡します。独身の知人を紹介しようかと提案しましょう。",
        "roleBJa": "あなたは28歳の親友です。親から結婚を急かされるプレッシャーを話し、理想の相手の条件を伝えましょう。",
        "roleAVi": "Tháng sau bạn kết hôn, trao thiệp mời cho bạn thân B (28 tuổi, đang bị gia đình giục) và muốn giới thiệu bạn độc thân của chồng/vợ tại đám cưới.",
        "roleBVi": "Chia sẻ áp lực bị gia đình giục và nói rõ mẫu người mình muốn quen."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "出会いの機会が少ないため、結婚相談所に登録しに来ました。希望する相手の条件をカウンセラーに伝えましょう。",
        "roleBJa": "あなたはカウンセラーです。性格・趣味・将来のライフスタイルなどを丁寧にヒアリングしましょう。",
        "roleAVi": "24 tuổi, ít cơ hội gặp gỡ nên đến trung tâm mai mối (結婚相談所) đăng ký, trả lời câu hỏi khảo sát.",
        "roleBVi": "Nhân viên tư vấn, hỏi chi tiết tính cách, sở thích và điều kiện mong muốn của A."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "来月の結婚式の招待状だよ！よかったら、旦那の独身の友達を紹介しようか？",
        "vi": "Thiệp mời đám cưới tháng sau đây nè! Hay là mình giới thiệu bạn độc thân của chồng mình cho cậu nhé?"
      },
      {
        "speaker": "B",
        "ja": "わあ、おめでとう！最近、実家に帰るたびに親から結婚を催促されてプレッシャーなんだよね…。",
        "vi": "Ồ, chúc mừng cậu nhé! Dạo này cứ về quê là bố mẹ lại giục cưới làm mình áp lực ghê..."
      },
      {
        "speaker": "A",
        "ja": "どんなタイプの人だったらいいなあと思う？",
        "vi": "Cậu mong gặp người kiểu thế nào nhỉ?"
      },
      {
        "speaker": "B",
        "ja": "優しくてユーモアがあって、一緒にいるとリラックスできる人だったらいいなあ。ぜひ紹介して！",
        "vi": "Ước gì gặp được người dịu dàng, hài hước và ở bên thấy thoải mái. Nhất định giới thiệu cho mình nhé!"
      }
    ]
  },
  {
    "id": "kaiwa_5_4",
    "tier": "N3C",
    "week": 5,
    "day": 4,
    "code": "N3C • Tuần 5 - Ngày 4",
    "level": "N3C",
    "topic": "Khám bệnh & Nghỉ ốm",
    "titleJa": "体の調子はどうですか？",
    "titleVi": "Mô tả triệu chứng với bác sĩ & Xin nghỉ ốm",
    "grammar": "〜から〜にかけて",
    "vocab": "診察、症状、咳、喉の痛み、処方箋、マイナ保険証、有給",
    "goalVi": "Mô tả chính xác triệu chứng bệnh với bác sĩ và báo nghỉ ốm chuẩn mực cho trưởng phòng.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "昨日の夜から今朝にかけて発熱と喉の痛みがあります。病院で医師に症状とアレルギーの有無を正確に伝えましょう。",
        "roleBJa": "あなたは医師です。症状の経過や薬のアレルギーを確認し、検査と処方箋について説明しましょう。",
        "roleAVi": "Từ hôm qua đến sáng nay cơ thể mệt mỏi, sốt và đau họng, đến phòng khám mô tả triệu chứng cho bác sĩ.",
        "roleBVi": "Bạn là bác sĩ. Hỏi kỹ triệu chứng, tiền sử dị ứng thuốc và kê đơn thuốc (処方箋)."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "体調不良のため、今朝は会社を休むことにしました。部長に電話して症状と業務の連絡を伝えましょう。",
        "roleBJa": "あなたは部長です。無理をせず病院へ行って休むように伝え、急ぎの業務がないか確認しましょう。",
        "roleAVi": "Từ đêm qua đến sáng nay đau bụng/sốt nên gọi điện cho trưởng phòng xin nghỉ phép hôm nay.",
        "roleBVi": "Bạn là trưởng phòng. Hỏi thăm tình hình, xác nhận xem có cần hỗ trợ đi bệnh viện không và dặn nghỉ ngơi."
      }
    ],
    "dialogue": [
      {
        "speaker": "B (Bác sĩ)",
        "ja": "今日はどうされましたか。いつ頃から調子が悪いですか。",
        "vi": "Hôm nay bạn thấy trong người thế nào? Bắt đầu khó chịu từ khoảng lúc nào?"
      },
      {
        "speaker": "A (Bệnh nhân)",
        "ja": "昨日の夜から今朝にかけて、喉が痛くて38度くらいの熱が出ました。咳も少し出ます。",
        "vi": "Từ tối qua đến sáng nay tôi bị đau họng và sốt khoảng 38 độ ạ. Có ho nhẹ nữa ạ."
      },
      {
        "speaker": "B (Bác sĩ)",
        "ja": "わかりました。念のため検査をしましょう。これまでお薬でアレルギーが出たことはありますか。",
        "vi": "Tôi hiểu rồi. Để chắc chắn mình làm xét nghiệm nhé. Trước đây bạn có từng bị dị ứng thuốc nào không?"
      },
      {
        "speaker": "A (Bệnh nhân)",
        "ja": "いいえ、ありません。マイナ保険証に薬の履歴も入っています。",
        "vi": "Dạ không có ạ. Lịch sử dùng thuốc cũng có lưu trên thẻ bảo hiểm My Number rồi ạ."
      }
    ]
  },
  {
    "id": "kaiwa_5_5",
    "tier": "N3C",
    "week": 5,
    "day": 5,
    "code": "N3C • Tuần 5 - Ngày 5",
    "level": "N3C",
    "topic": "Tâm sự tình cảm & Con cái",
    "titleJa": "恋人、子供について",
    "titleVi": "Tâm sự người yêu bận rộn & Chuyện dạy con",
    "grammar": "たとえ〜ても、もしかすると〜かもしれない、必ずしも〜とは限らない、まるで〜よう",
    "vocab": "飽きる、いたずら、すれ違い、個性、伸ばす",
    "goalVi": "Vận dụng các mẫu câu phỏng đoán và nhượng bộ (必ずしも〜とは限らない・たとえ〜ても) để trấn an bạn bè hoặc bàn chuyện giáo dục con.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "最近恋人が忙しくて連絡が減り、飽きられたのではないかと不安です。親友に相談しましょう。",
        "roleBJa": "あなたは親友です。連絡が少ないからといって必ずしも気持ちが冷めたとは限らないと励まし、素直に気持ちを伝えるよう勧めましょう。",
        "roleAVi": "Gần đây người yêu bận quá ít nhắn tin, bạn lo đối phương chán mình nên tâm sự với bạn thân.",
        "roleBVi": "An ủi A rằng ít liên lạc không hẳn là hết yêu (必ずしも飽きたとは限らない), khuyên nên chia sẻ thẳng thắn."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "2人の子どものうち下の子が勉強せずいたずらばかりで心配です。配偶者に悩みを話しましょう。",
        "roleBJa": "あなたは配偶者です。子どもそれぞれの個性を大切にし、兄弟を比べずに長所を伸ばそうと話し合いましょう。",
        "roleAVi": "Mẹ có 2 con: bé đầu chăm học, bé thứ hai nghịch ngợm không thích học nên rất lo lắng, tâm sự với chồng.",
        "roleBVi": "Bạn là chồng. Phân tích mỗi đứa trẻ có một cá tính/thế mạnh riêng, không nên so sánh 2 con."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "最近、彼氏が忙しくてあまり連絡をくれないんだ。もしかすると私のことに飽きたのかもしれない…。",
        "vi": "Dạo này anh ấy bận quá chẳng mấy khi nhắn tin. Biết đâu anh ấy chán mình rồi cũng nên..."
      },
      {
        "speaker": "B",
        "ja": "連絡が減ったからといって、必ずしも気持ちが冷めたとは限らないよ。本当に仕事が大変な時期なのかも。",
        "vi": "Ít liên lạc hơn không hẳn là hết tình cảm đâu. Có khi đúng đợt công việc anh ấy căng thẳng thật đấy."
      },
      {
        "speaker": "A",
        "ja": "そうかなあ。たとえ忙しくても、寝る前に一言だけメッセージが欲しいんだよね。",
        "vi": "Thế à. Dù có bận đến mấy mình cũng chỉ cần một tin nhắn ngắn trước khi ngủ thôi."
      },
      {
        "speaker": "B",
        "ja": "その気持ちを我慢しないで、今度会ったときに素直に伝えてみたら？きっと分かってくれるよ。",
        "vi": "Đừng giữ trong lòng, lần tới gặp cứ nhẹ nhàng nói thẳng cảm giác đó xem sao? Chắc chắn anh ấy sẽ hiểu thôi."
      }
    ]
  },
  {
    "id": "kaiwa_5_6",
    "tier": "N3C",
    "week": 5,
    "day": 6,
    "code": "N3C • Tuần 5 - Ngày 6",
    "level": "N3C",
    "topic": "Sức khỏe & Quà về nước",
    "titleJa": "健康、お土産について",
    "titleVi": "Tư vấn giảm cân khoa học & Chọn quà về Việt Nam",
    "grammar": "だけど、ですから、ところが、ところで",
    "vocab": "食生活、カロリー計算アプリ、水分補給、プロテイン、自炊、お土産、抹茶、化粧品",
    "goalVi": "Sử dụng mượt mà các liên từ nối câu khi tư vấn chế độ ăn uống – tập luyện lành mạnh và gợi ý quà Nhật mang về Việt Nam.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "最近太ってきたのでダイエットを始めたいですが、甘いものがやめられません。健康的な方法を友達に相談しましょう。",
        "roleBJa": "あなたは友達です。無理な食事制限はやめて、カロリー計算アプリや毎日のウォーキング、水分補給を勧めましょう。",
        "roleAVi": "Dạo này tăng cân nhưng mê đồ ngọt không cưỡng lại được, muốn giảm cân mà chưa biết bắt đầu từ đâu.",
        "roleBVi": "Khuyên A giảm từ từ bằng app tính calo, uống đủ nước, đi bộ/tập gym và tự nấu ăn thay vì nhịn ăn cực đoan."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "連休にベトナムへ一時帰国します。両親や親戚に喜ばれる日本のお土産について友達に相談しましょう。",
        "roleBJa": "あなたは友達です。抹茶のお菓子、サプリメント、化粧品など相手別におすすめのお土産を提案しましょう。",
        "roleAVi": "Kỳ nghỉ lễ sắp về Việt Nam, băn khoăn nên mua quà gì ở Nhật cho bố mẹ và họ hàng.",
        "roleBVi": "Gợi ý các món quà thiết thực được ưa chuộng (thực phẩm chức năng, trà xanh Matcha, bánh kẹo nội địa, mỹ phẩm)."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "最近ちょっと太ってきたからダイエットしたいんだけど、甘いものが大好きでなかなか我慢できないんだ。",
        "vi": "Dạo này hơi tăng cân nên mình muốn giảm cân, nhưng mê đồ ngọt quá chẳng nhịn được."
      },
      {
        "speaker": "B",
        "ja": "無理に我慢すると続かないよ。ところで、カロリー計算アプリを使ってみたことはある？",
        "vi": "Ép nhịn quá không theo lâu được đâu. Mà cậu đã thử dùng app tính calo bao giờ chưa?"
      },
      {
        "speaker": "A",
        "ja": "まだないんだ。食べ物を記録するだけで変わるの？",
        "vi": "Chưa thử bao giờ. Chỉ ghi lại đồ ăn thôi mà cũng hiệu quả à?"
      },
      {
        "speaker": "B",
        "ja": "うん！意識が変わるし、毎日20分ウォーキングして水分補給をしっかりするだけでも少しずつ改善するよ。",
        "vi": "Ừ! Nhận thức thay đổi hẳn đấy, kết hợp đi bộ 20 phút mỗi ngày và uống đủ nước thôi là cũng cải thiện dần rồi."
      }
    ]
  },
  {
    "id": "kaiwa_5_7",
    "tier": "N3C",
    "week": 5,
    "day": 7,
    "code": "N3C • Tuần 5 - Ngày 7",
    "level": "N3C",
    "topic": "Thuyết trình Tuần 5",
    "titleJa": "発表会④：「足ることを知る者は幸福なり」",
    "titleVi": "Thuyết trình: Quan điểm về câu “Biết đủ là hạnh phúc”",
    "grammar": "Tổng hợp ngữ pháp Tuần 5 (〜はもちろん・必ずしも〜とは限らない・ところが)",
    "vocab": "足るを知る、幸福、SNS、比較、感謝、心のゆとり",
    "goalVi": "Phát biểu quan điểm cá nhân 2–3 phút về hạnh phúc và cách giữ tâm bình an trong thời đại mạng xã hội (SNS).",
    "roleplays": [
      {
        "title": "発表会テーマ",
        "roleAJa": "「足ることを知る者は幸福なり」という言葉に対する自分の考えを、現代のSNS社会と絡めて2〜3分で発表しましょう。",
        "roleBJa": "発表を聞いて、共感した点や別の視点から質問しましょう。",
        "roleAVi": "Trình bày suy nghĩ của bạn về câu 「足ることを知る者は幸福なり」(Người biết đủ là người hạnh phúc) gắn với cuộc sống hiện đại.",
        "roleBVi": "Nghe và trao đổi 1 góc nhìn bổ sung hoặc đặt câu hỏi phản biện nhẹ nhàng."
      }
    ],
    "dialogue": [
      {
        "speaker": "Người thuyết trình",
        "ja": "今日は「足ることを知る者は幸福なり」という言葉について、私の考えをお話しします。",
        "vi": "Hôm nay mình xin chia sẻ suy nghĩ của mình về câu nói “Người biết đủ là người hạnh phúc”."
      },
      {
        "speaker": "Người thuyết trình",
        "ja": "今の時代、SNSを見ると他人と自分を比べてしまい、もっとお金や物が欲しいと焦ることがよくあります。",
        "vi": "Thời nay, cứ lướt mạng xã hội là mình dễ so sánh bản thân với người khác rồi sốt ruột muốn có thêm tiền bạc, vật chất."
      },
      {
        "speaker": "Người thuyết trình",
        "ja": "しかし、高い物が必ずしも幸せにつながるとは限りません。毎日健康で家族と笑い合えることに感謝できる人が本当に幸せだと思います。",
        "vi": "Tuy nhiên, đồ đắt tiền không hẳn lúc nào cũng mang lại hạnh phúc. Người biết trân trọng sức khỏe mỗi ngày và nụ cười bên gia đình mới thực sự hạnh phúc."
      },
      {
        "speaker": "Bạn cùng lớp",
        "ja": "とても共感しました。努力して上を目指すことと「足るを知る」こと、バランスが大切ですね。",
        "vi": "Mình rất đồng cảm. Giữa việc nỗ lực vươn lên và việc “biết đủ”, sự cân bằng thật quan trọng nhỉ."
      }
    ]
  },
  {
    "id": "kaiwa_6_1",
    "tier": "N3C",
    "week": 6,
    "day": 1,
    "code": "N3C • Tuần 6 - Ngày 1",
    "level": "N3C",
    "topic": "Xử lý tình huống bất ngờ",
    "titleJa": "突然のトラブル対応",
    "titleVi": "Động viên bạn bị ốm ngày thi & Sự cố hỏng xe đạp",
    "grammar": "もし〜なら、もし〜としても、もし〜たら、もし〜としたって",
    "vocab": "努力、体調管理、挑戦、通過点、パンク、修理",
    "goalVi": "Biết cách an ủi bạn khi gặp sự cố ngoài ý muốn ngày thi và gọi điện nhờ hỗ trợ khi xe đạp hỏng giữa đường.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "JLPTに向けて毎日一生懸命勉強したのに、試験当日に体調を崩して実力を出せませんでした。悔しい気持ちを友達に話しましょう。",
        "roleBJa": "あなたは友達です。努力は決して無駄にならないこと、試験は通過点であることを伝えて温かく励ましましょう。",
        "roleAVi": "Ôn thi JLPT rất chăm nhưng đúng ngày thi bị ốm nên làm bài không tốt, rất thất vọng.",
        "roleBVi": "An ủi bạn rằng nỗ lực không bao giờ uổng phí, kỳ thi chỉ là điểm đi qua (通過点) để chuẩn bị tốt hơn cho kỳ tới."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "自転車で通学中にタイヤがパンクして少し転んでしまいました。近くの友達に電話して助けを求めましょう。",
        "roleBJa": "あなたは友達です。怪我がないか心配し、すぐ駆けつけるか近くの自転車屋を案内しましょう。",
        "roleAVi": "Đang đạp xe đi học thì bị thủng lốp (パンク) và ngã trầy nhẹ. Gọi điện nhờ bạn giúp.",
        "roleBVi": "Hỏi xem A có bị đau không, chỉ tiệm sửa xe gần nhất hoặc chạy ra hỗ trợ."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "せっかく毎日頑張って勉強したのに、JLPTの当日に体調を崩して全然できなかったんだ…。",
        "vi": "Mất công ngày nào cũng chăm chỉ ôn bài, vậy mà đúng hôm thi JLPT lại ốm làm chẳng được gì..."
      },
      {
        "speaker": "B",
        "ja": "それは本当に悔しかったね。でも、もし今回うまくいかなかったとしても、これまでの努力は決して無駄にならないよ。",
        "vi": "Tiếc thật đấy. Nhưng giả sử lần này chưa đạt như ý đi nữa, những nỗ lực vừa qua tuyệt đối không hề uổng phí đâu."
      },
      {
        "speaker": "A",
        "ja": "ありがとう。そう言ってもらえると少し気持ちが楽になったよ。",
        "vi": "Cảm ơn cậu. Nghe cậu nói vậy mình cũng thấy nhẹ lòng hơn chút rồi."
      },
      {
        "speaker": "B",
        "ja": "試験はただの通過点だよ！まずは体調をしっかり整えて、次のチャンスに挑戦しよう。",
        "vi": "Kỳ thi chỉ là một chặng đi qua thôi! Trước hết cứ dưỡng sức cho khỏe rồi chinh phục cơ hội tới nhé."
      }
    ]
  },
  {
    "id": "kaiwa_6_2",
    "tier": "N3C",
    "week": 6,
    "day": 2,
    "code": "N3C • Tuần 6 - Ngày 2",
    "level": "N3C",
    "topic": "Vượt qua thất bại & Công việc",
    "titleJa": "失敗は成功の母",
    "titleVi": "An ủi bạn thi trượt & Băn khoăn điều chuyển công tác",
    "grammar": "〜ことになる、〜ことにする、〜が／けれど、〜ことはない",
    "vocab": "失敗は成功の元、味方、実務経験、新施設、担当者、転勤・異動",
    "goalVi": "Sử dụng tinh tế các câu nói động viên tự nhiên như người Nhật và phân tích lợi – hại khi được cấp trên đề nghị chuyển sang cơ sở mới.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "大学入試に2回続けて落ちてしまい、両親に申し訳なくて顔向けできません。友達に悩みを相談しましょう。",
        "roleBJa": "あなたは友達です。Aさんの努力を認め、「一人じゃないよ」と寄り添って両親に正直に話すよう勧めましょう。",
        "roleAVi": "Thi đại học 2 lần vẫn thiếu điểm nên ngại không dám đối diện bố mẹ.",
        "roleBVi": "Lắng nghe, đồng cảm (「気持ちはすごくわかるよ」「一人じゃないよ」) và khuyên A nói thật nỗ lực của mình với bố mẹ."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "社長から新設施設の責任者を任されそうですが、今の仲間と離れることや責任の重さに迷っています。友達に相談しましょう。",
        "roleBJa": "あなたは友達です。評価されているチャンスであることを伝えつつ、サポート体制や待遇を社長に確認するよう勧めましょう。",
        "roleAVi": "Công ty mở cơ sở mới, giám đốc muốn bạn làm người phụ trách vì có kinh nghiệm thực tế nhưng bạn ngại thay đổi. Hỏi ý kiến bạn B.",
        "roleBVi": "Phân tích đây là cơ hội thể hiện năng lực/tăng thu nhập nhưng cũng khuyên A trao đổi rõ điều kiện hỗ trợ với giám đốc."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "社長から「新しい施設の担当者になってほしい」って言われたんだけど、今の職場の仲間と離れたくなくて迷ってるんだ。",
        "vi": "Giám đốc bảo muốn mình sang phụ trách cơ sở mới, nhưng mình không muốn xa đồng nghiệp ở chỗ hiện tại nên phân vân quá."
      },
      {
        "speaker": "B",
        "ja": "それだけAさんの実務経験が評価されているってことだよ！すごいことじゃない。",
        "vi": "Điều đó chứng tỏ kinh nghiệm thực tế của bạn được đánh giá rất cao đấy! Quá tuyệt còn gì."
      },
      {
        "speaker": "A",
        "ja": "嬉しいけれど、責任が重くなりそうで自分にできるか不安なんだ。",
        "vi": "Vui thì có vui, nhưng sợ trách nhiệm nặng quá không biết mình có kham nổi không."
      },
      {
        "speaker": "B",
        "ja": "一人で抱え込むことはないよ。まず社長にサポート体制や待遇について正直に相談してみることにしたらどう？",
        "vi": "Đừng tự ôm hết một mình. Trước hết cứ thử trao đổi thẳng với giám đốc về chế độ hỗ trợ và đãi ngộ xem sao?"
      }
    ]
  },
  {
    "id": "kaiwa_6_3",
    "tier": "N3C",
    "week": 6,
    "day": 3,
    "code": "N3C • Tuần 6 - Ngày 3",
    "level": "N3C",
    "topic": "Đi muộn & Giải trình",
    "titleJa": "遅刻",
    "titleVi": "Kể chuyện đi học sát giờ & Xin lỗi cấp trên khi đi làm muộn",
    "grammar": "〜るところ、〜たばかり",
    "vocab": "ギリギリ、間に合う、遅延証明書、報連相、謝罪",
    "goalVi": "Kể chuyện sinh động với bạn bè và thực hiện chuẩn quy tắc xin lỗi, báo cáo (kèm giấy xác nhận tàu trễ 遅延証明書 trên web/ga) với cấp trên.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "今朝トラブルがあって授業にギリギリ間に合いました。何があったのか休み時間に友達へ話しましょう。",
        "roleBJa": "あなたは友達です。大変だったねと労い、お昼ご飯に誘いましょう。",
        "roleAVi": "Sáng nay gặp chuyện dọc đường nên chạy vào lớp sát giờ (ギリギリ), kể lại cho bạn nghe.",
        "roleBVi": "Hỏi chuyện gì xảy ra và rủ đi ăn trưa lấy lại sức."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "電車の遅延（または寝坊）で会社に遅刻してしまいました。上司に誠実に謝罪し、遅延証明書を提出しましょう。",
        "roleBJa": "あなたは上司です。遅れると分かった時点で早めに連絡する大切さを伝え、すぐ業務に入るよう指示しましょう。",
        "roleAVi": "Hôm nay đi làm muộn (do tàu trễ hoặc ngủ quên). Xin lỗi cấp trên, giải thích ngắn gọn và báo phương án bù việc.",
        "roleBVi": "Bạn là cấp trên. Hỏi lý do, nhắc nhớ nhắn tin báo sớm ngay khi biết sẽ muộn."
      }
    ],
    "dialogue": [
      {
        "speaker": "A (Nhân viên)",
        "ja": "課長、遅刻してしまい大変申し訳ございません。人身事故で電車が20分ほど止まってしまいまして…。",
        "vi": "Trưởng phòng ơi, em đi làm muộn thật sự rất xin lỗi ạ. Do sự cố trên tuyến nên tàu bị dừng khoảng 20 phút ạ..."
      },
      {
        "speaker": "B (Cấp trên)",
        "ja": "電車の遅延なら仕方ないね。ただ、遅れると分かった時点で早めにチャットか電話で連絡してくれると助かるよ。",
        "vi": "Tàu trễ thì đành chịu thôi. Chỉ là ngay lúc biết sẽ muộn em nhớ nhắn tin hoặc gọi báo sớm một tiếng nhé."
      },
      {
        "speaker": "A (Nhân viên)",
        "ja": "申し訳ありません。駅のホームページから遅延証明書をダウンロードしましたので、後ほど提出いたします。",
        "vi": "Em xin lỗi ạ. Em đã tải giấy xác nhận tàu trễ từ trang web nhà ga rồi, lát nữa em xin nộp lại ạ."
      },
      {
        "speaker": "B (Cấp trên)",
        "ja": "わかりました。じゃあ、これから朝のミーティングを始めるところだから、すぐ席についてね。",
        "vi": "Được rồi. Bây giờ chuẩn bị bắt đầu cuộc họp sáng rồi, em vào chỗ ngồi ngay nhé."
      }
    ]
  },
  {
    "id": "kaiwa_6_4",
    "tier": "N3C",
    "week": 6,
    "day": 4,
    "code": "N3C • Tuần 6 - Ngày 4",
    "level": "N3C",
    "topic": "Tiệc công ty thời hiện đại",
    "titleJa": "会社の飲み会",
    "titleVi": "Tiệc tất niên (忘年会) & Cách từ chối đi nhậu khéo léo",
    "grammar": "〜わけではない、〜わけがない",
    "vocab": "忘年会、飲み会、ワークライフバランス、断る、一次会",
    "goalVi": "Sử dụng tinh tế 〜わけではない (không hẳn là...) để từ chối tiệc nhậu mà không làm mất lòng đồng nghiệp theo văn hóa công sở Nhật sau 2020.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "来月の忘年会に参加するか迷っています。同僚のBさんに職場の雰囲気や参加予定を聞いてみましょう。",
        "roleBJa": "あなたは同僚です。最近は一次会だけの参加や欠席も尊重される雰囲気だと伝え、無理のない参加を勧めましょう。",
        "roleAVi": "Tháng sau có tiệc tất niên (忘年会), phân vân có nên đi không nên hỏi ý kiến đồng nghiệp B.",
        "roleBVi": "Trao đổi ưu/nhược điểm (dịp giao lưu nhưng giờ công ty cũng tôn trọng lựa chọn cá nhân, có thể chỉ dự tăng 1)."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "仕事後に頻繁に飲み会へ誘われますが、勉強や休息の時間を確保したいです。角が立たない断り方を友達に相談しましょう。",
        "roleBJa": "あなたは友達です。資格勉強や家族の予定を理由に、笑顔で丁寧に断るフレーズを一緒に考えましょう。",
        "roleAVi": "Hầu như ngày nào tan làm cũng bị rủ đi nhậu, bạn muốn về sớm học/nghỉ nhưng ngại từ chối. Nhờ B tư vấn.",
        "roleBVi": "Gợi ý cách từ chối lịch sự (ví dụ có lịch học tiếng Nhật online, nấu ăn ở nhà...)."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "来月の忘年会、参加するかどうか迷ってるんだ。行きたくないわけではないんだけど、帰りが遅くなりそうで…。",
        "vi": "Tiệc tất niên tháng sau mình đang phân vân không biết có nên đi không. Không hẳn là không muốn đi, nhưng sợ về muộn quá..."
      },
      {
        "speaker": "B",
        "ja": "最近は無理に参加しなくても大丈夫な職場が増えたよね。一次会だけ参加して早めに帰る人も多いよ。",
        "vi": "Dạo này nhiều công ty không còn ép phải tham gia nữa rồi. Nhiều người cũng chỉ dự tăng 1 rồi về sớm đấy."
      },
      {
        "speaker": "A",
        "ja": "あ、それなら安心！普段の飲み会も、断り方が難しくて困ってたんだ。",
        "vi": "À, vậy thì yên tâm rồi! Mấy buổi đi nhậu ngày thường mình cũng ngại chẳng biết từ chối thế nào."
      },
      {
        "speaker": "B",
        "ja": "「夜は資格の勉強をしているので、また今度お願いします」って笑顔で伝えれば、嫌な顔されるわけがないよ。",
        "vi": "Cứ cười tươi nói “Buổi tối em đang học thi chứng chỉ nên xin phép hẹn lần sau ạ” thì chẳng ai khó chịu đâu."
      }
    ]
  },
  {
    "id": "kaiwa_6_5",
    "tier": "N3C",
    "week": 6,
    "day": 5,
    "code": "N3C • Tuần 6 - Ngày 5",
    "level": "N3C",
    "topic": "Luyện nói & Luật xe đạp mới",
    "titleJa": "会話の悩み・日本の自転車ルール",
    "titleVi": "Khắc phục ngại nói tiếng Nhật & Luật đi xe đạp tại Nhật (cập nhật 2024–2026)",
    "grammar": "決して〜ない、まったく〜ない、めったに〜ない、少しも〜ない",
    "vocab": "ボランティアクラス、車道左側通行、ヘルメット、ながらスマホ禁止、飲酒運転禁止、青切符",
    "goalVi": "Tư vấn cách tự tin giao tiếp tiếng Nhật và nắm vững luật giao thông xe đạp mới tại Nhật (đội mũ bảo hiểm, cấm dùng điện thoại/uống rượu khi đạp xe, chế độ phạt mới).",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "毎日日本語を勉強しているのに、職場の日本人と話すときは緊張してうまく話せません。友達に相談しましょう。",
        "roleBJa": "あなたは友達です。ニュースを聴いたりボランティア教室で練習したりするコツを伝え、「決して諦めないで」と応援しましょう。",
        "roleAVi": "Học tiếng Nhật mỗi ngày nhưng vẫn ngại nói với đồng nghiệp Nhật nên mất tự tin. Tâm sự với bạn B.",
        "roleBVi": "Khuyên kết hợp nghe tin tức, tham gia lớp thiện nguyện, luyện hội thoại cùng bạn và động viên 「決してあきらめないで」."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "日本で買った自転車に乗っていたところ、日本の交通ルールを知らず注意されました。詳しいルールを教えてもらいましょう。",
        "roleBJa": "あなたは日本生活が長い先輩です。車道左側通行・夜間ライト点灯・ながらスマホ禁止・飲酒運転禁止・ヘルメット着用努力義務を丁寧に教えましょう。",
        "roleAVi": "Mới sang Nhật mua xe đạp nhưng chưa rõ luật đi xe đạp tại Nhật nên đi sai làn/cầm điện thoại, được bạn B nhắc nhở.",
        "roleBVi": "Giải thích rõ luật xe đạp Nhật Bản mới nhất (đi bên trái lòng đường, bật đèn ban đêm, cấm tuyệt đối xem điện thoại & uống rượu, khuyến khích đội mũ bảo hiểm)."
      }
    ],
    "dialogue": [
      {
        "speaker": "B",
        "ja": "あ、Aさん危ない！自転車に乗りながらスマホを見るのは法律で厳しく禁止されているんだよ。",
        "vi": "Ơ A ơi nguy hiểm! Vừa đạp xe vừa xem điện thoại bị pháp luật Nhật cấm rất nghiêm đấy nhé."
      },
      {
        "speaker": "A",
        "ja": "えっ、そうなんですか！日本の自転車ルールが少しも分からなくて、すみません。",
        "vi": "Ơ thế ạ! Em chẳng biết chút nào về luật đi xe đạp ở Nhật cả, xin lỗi anh/chị ạ."
      },
      {
        "speaker": "B",
        "ja": "最近は罰則もすごく厳しくなったんだ。基本は車道の左側通行で、夜間は必ずライトをつけること。それに飲酒運転は決してダメだよ。",
        "vi": "Dạo này mức phạt cũng tăng rất nặng rồi. Cơ bản là đi bên trái lòng đường, buổi tối bắt buộc bật đèn. Và tuyệt đối không được uống rượu lái xe đạp nhé."
      },
      {
        "speaker": "A",
        "ja": "教えてくれてありがとうございます！安全のためにヘルメットも買うようにします。",
        "vi": "Cảm ơn anh/chị đã nhắc em ạ! Để an toàn em cũng sẽ mua thêm mũ bảo hiểm luôn ạ."
      }
    ]
  },
  {
    "id": "kaiwa_6_6",
    "tier": "N3C",
    "week": 6,
    "day": 6,
    "code": "N3C • Tuần 6 - Ngày 6",
    "level": "N3C",
    "topic": "Ẩm thực & Thuyết phục",
    "titleJa": "ベトナム料理紹介・旅行プラン相談",
    "titleVi": "Hướng dẫn nấu món Việt & Thuyết phục điểm du lịch",
    "grammar": "それと、あと、それとも、その上",
    "vocab": "調味料、ヌクマム、2泊3日、説得、観光スポット、穴場",
    "goalVi": "Vận dụng tự nhiên các từ nối それと・あと・それとも・その上 khi hướng dẫn nấu ăn hoặc thuyết phục bạn chọn địa điểm du lịch.",
    "roleplays": [
      {
        "title": "ロールプレイ１",
        "roleAJa": "日本人の友達を家に招いて、一緒にベトナム料理（フォーや生春巻きなど）を作ります。材料や調味料の使い方を教えましょう。",
        "roleBJa": "あなたは日本人の友達です。作り方を楽しく学びながら、日本のスーパーで調味料が買えるか質問しましょう。",
        "roleAVi": "Mời bạn Nhật đến nhà cùng nấu món Việt bạn thích (Phở / Bún chả / Gỏi cuốn) và hướng dẫn nguyên liệu, gia vị.",
        "roleBVi": "Hào hứng học cách nấu và hỏi xem gia vị Việt có mua được ở siêu thị Nhật không."
      },
      {
        "title": "ロールプレイ２",
        "roleAJa": "次の2泊3日の旅行先として金沢を提案していますが、友達はまだ迷っています。魅力を伝えて説得しましょう。",
        "roleBJa": "あなたは友達です。距離や予算を気にしていますが、Aさんの話を聞いて納得したら一緒に計画を立てましょう。",
        "roleAVi": "Lập kế hoạch du lịch 2 đêm 3 ngày nhưng bạn B chưa thích điểm bạn chọn. Nêu thêm ưu điểm (cảnh đẹp, ít đông đúc, đồ ăn ngon, giá hợp lý) để thuyết phục.",
        "roleBVi": "Lắng nghe các lý do A đưa ra và cùng thống nhất lịch trình."
      }
    ],
    "dialogue": [
      {
        "speaker": "A",
        "ja": "次の2泊3日の旅行、やっぱり金沢にしない？景色がきれいなだけじゃなくて、海鮮もすごく美味しいんだよ。",
        "vi": "Chuyến du lịch 2 đêm 3 ngày tới hay mình đi Kanazawa nhé? Không chỉ cảnh đẹp mà hải sản cũng cực ngon đấy."
      },
      {
        "speaker": "B",
        "ja": "うーん、ちょっと遠いかなと思って。移動に時間がかからない場所と、それとも温泉地のほうがいいかな。",
        "vi": "Ừm, mình cứ sợ hơi xa. Chọn nơi đi lại nhanh hay là khu suối nước nóng thì hơn nhỉ?"
      },
      {
        "speaker": "A",
        "ja": "新幹線なら意外とすぐ着くよ！それと、有名な観光地ほど混んでいないし、その上ホテルの料金も手頃なんだ。",
        "vi": "Đi Shinkansen thì đến nhanh không ngờ đâu! Với lại không quá đông như mấy điểm nổi tiếng kia, hơn nữa giá khách sạn cũng rất phải chăng."
      },
      {
        "speaker": "B",
        "ja": "そこまで言うなら行ってみようかな！あと、美味しいお寿司屋さんも調べておいてね。",
        "vi": "Cậu nói đến thế thì đi thử xem sao! À mà nhớ tra sẵn quán sushi ngon nữa nhé."
      }
    ]
  },
  {
    "id": "kaiwa_6_7",
    "tier": "N3C",
    "week": 6,
    "day": 7,
    "code": "N3C • Tuần 6 - Ngày 7",
    "level": "N3C",
    "topic": "Thuyết trình Tuần 6",
    "titleJa": "発表会⑤：ベトナムの旧正月（テト）",
    "titleVi": "Thuyết trình: Giới thiệu Tết cổ truyền Việt Nam (Tết Nguyên Đán)",
    "grammar": "Tổng hợp ngữ pháp 6 tuần (N3A – N3B – N3C)",
    "vocab": "旧正月、テト、バインチュン、お年玉、家族団らん、初詣",
    "goalVi": "Tự tin giới thiệu nét đẹp văn hóa Tết cổ truyền Việt Nam với người Nhật (so sánh với Tết dương lịch お正月 của Nhật).",
    "roleplays": [
      {
        "title": "発表会テーマ",
        "roleAJa": "「ベトナムの旧正月（テト）」について、日本のお正月と比較しながら2〜3分で発表しましょう。",
        "roleBJa": "発表を聞いて、伝統料理（バインチュン）や過ごし方について質問しましょう。",
        "roleAVi": "Giới thiệu Tết cổ truyền Việt Nam (thời gian, món ăn truyền thống như bánh chưng, phong tục chúc Tết – lì xì, không khí sum vầy).",
        "roleBVi": "Lắng nghe và đặt câu hỏi so sánh với Tết Nhật Bản (お正月)."
      }
    ],
    "dialogue": [
      {
        "speaker": "Người thuyết trình",
        "ja": "今日はベトナムで一番大切な祝日、「テト（旧正月）」について紹介します。",
        "vi": "Hôm nay mình xin giới thiệu về ngày lễ quan trọng nhất ở Việt Nam, đó là Tết Nguyên Đán."
      },
      {
        "speaker": "Người thuyết trình",
        "ja": "日本のお正月は1月1日ですが、ベトナムでは旧暦でお祝いするため、毎年1月下旬から2月中旬ごろになります。",
        "vi": "Tết ở Nhật là mùng 1 tháng 1 dương lịch, còn Việt Nam đón theo âm lịch nên rơi vào khoảng cuối tháng 1 đến giữa tháng 2 hằng năm."
      },
      {
        "speaker": "Người thuyết trình",
        "ja": "家族みんなで集まってバインチュンを食べたり、子どもたちにお年玉を渡したりします。日本にいても、最近はビデオ通話で家族と一緒に新年をお祝いしています。",
        "vi": "Cả gia đình quây quần ăn bánh chưng, lì xì cho trẻ nhỏ. Dù ở Nhật nhưng dạo này mình vẫn gọi video đón giao thừa cùng gia đình."
      },
      {
        "speaker": "Bạn cùng lớp",
        "ja": "日本のお正月と似ているところも多くて面白いですね！バインチュンを一度食べてみたいです。",
        "vi": "Có nhiều nét giống Tết Nhật Bản thú vị quá nhỉ! Mình muốn ăn thử bánh chưng một lần quá."
      }
    ]
  }
];

export function getKaiwaLessonById(lessonId) {
  if (!lessonId) return null;
  return KAIWA_LESSONS_2026.find((l) => l.id === lessonId) || null;
}
