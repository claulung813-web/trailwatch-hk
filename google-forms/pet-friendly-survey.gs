/**
 * 香港寵物友善環境調查 / Hong Kong Pet-Friendly Survey
 *
 * 使用方法 / How to use:
 * 1. 打開 https://script.google.com ，新增專案
 * 2. 將整個檔案貼上，按「執行」createPetFriendlySurvey
 * 3. 批准權限後，到「執行記錄」複製問卷連結
 */
function createPetFriendlySurvey() {
  const form = FormApp.create('香港寵物友善環境調查 Hong Kong Pet-Friendly Survey');
  form
    .setDescription(
      '我們希望了解香港寵物主人及市民對寵物友善設施、行山徑及戶外活動的意見。問卷約需 5 分鐘，所有回覆只作統計及改善活動之用。\n\n' +
      'We would like to understand the views of pet owners and the public on pet-friendly facilities, trails and outdoor activities in Hong Kong. ' +
      'The survey takes about 5 minutes. Responses are used for statistics and event planning only.'
    )
    .setProgressBar(true)
    .setCollectEmail(false)
    .setAllowResponseEdits(false)
    .setConfirmationMessage('多謝你的寶貴意見！Thank you for your feedback!');

  // ---------- 第 1 部分：基本資料 ----------
  form.addListItem()
    .setTitle('你居住的地區 Which district do you live in?')
    .setChoiceValues([
      '中西區 Central & Western', '灣仔 Wan Chai', '東區 Eastern', '南區 Southern',
      '油尖旺 Yau Tsim Mong', '深水埗 Sham Shui Po', '九龍城 Kowloon City', '黃大仙 Wong Tai Sin', '觀塘 Kwun Tong',
      '葵青 Kwai Tsing', '荃灣 Tsuen Wan', '屯門 Tuen Mun', '元朗 Yuen Long', '北區 North',
      '大埔 Tai Po', '沙田 Sha Tin', '西貢 Sai Kung', '離島 Islands',
    ])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('你的年齡 Age group')
    .setChoiceValues(['18 歲以下 Under 18', '18–24', '25–34', '35–44', '45–54', '55–64', '65 歲或以上 65+'])
    .setRequired(true);

  const hasPet = form.addMultipleChoiceItem()
    .setTitle('你現時有飼養寵物嗎？ Do you currently have a pet?')
    .setRequired(true);

  // ---------- 第 2 部分：寵物資料（只限有寵物人士） ----------
  const petSection = form.addPageBreakItem()
    .setTitle('你的寵物 About your pet');

  form.addCheckboxItem()
    .setTitle('你飼養的寵物種類 What kind of pet(s) do you have?')
    .setChoiceValues(['狗 Dog', '貓 Cat', '兔 Rabbit', '雀鳥 Bird', '倉鼠／小動物 Hamster / small animal'])
    .showOtherOption(true)
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('如有養狗，牠的體型是？ If you have a dog, what size is it?')
    .setChoiceValues([
      '小型（10 公斤以下）Small (under 10 kg)',
      '中型（10–25 公斤）Medium (10–25 kg)',
      '大型（25 公斤以上）Large (over 25 kg)',
      '沒有養狗 No dog',
    ]);

  form.addMultipleChoiceItem()
    .setTitle('你多久帶寵物外出散步或行山一次？ How often do you take your pet out for walks or hikes?')
    .setChoiceValues(['每天 Daily', '每週數次 A few times a week', '每週一次 Weekly', '每月一次 Monthly', '很少或從不 Rarely / never'])
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('你通常帶寵物去哪裡？ Where do you usually take your pet?')
    .setChoiceValues([
      '郊野公園／行山徑 Country parks / hiking trails',
      '海濱長廊 Waterfront promenades',
      '寵物公園 Pet gardens',
      '泳灘 Beaches',
      '市區公園 Urban parks',
      '寵物友善餐廳／咖啡店 Pet-friendly restaurants / cafés',
      '商場 Shopping malls',
    ])
    .showOtherOption(true);

  form.addCheckboxItem()
    .setTitle('你曾否帶寵物走過以下香港島環島徑路段？ Which Hong Kong Island Coastal Trail sections have you walked with your pet?')
    .setChoiceValues([
      '維港西段 Western Harbour Walk',
      '摩星嶺段 Mount Davis Walk',
      '香港仔段 Aberdeen Harbour Walk',
      '南區沙灘段 Southside Beaches Walk',
      '大潭自然段 Tai Tam Nature Walk',
      '龍脊段 Dragon\'s Back Walk',
      '柴灣段 Chai Wan Walk',
      '維港東段 Eastern Harbour Walk',
      '未曾走過 None',
    ]);

  form.addCheckboxItem()
    .setTitle('帶寵物外出時，你遇到的最大困難是？ What are the biggest challenges when going out with your pet?')
    .setChoiceValues([
      '太多地方不准寵物進入 Too many places do not allow pets',
      '公共交通難以攜帶寵物 Hard to bring pets on public transport',
      '缺乏飲用水供應 Lack of drinking water',
      '缺乏狗糞收集箱 Lack of dog waste bins',
      '天氣炎熱、缺乏遮蔭 Heat and lack of shade',
      '人多擠迫 Crowds',
      '其他市民的不友善態度 Unfriendly attitudes from others',
      '不清楚相關規例（例如是否需要拖帶）Unclear rules (e.g. leash requirements)',
    ])
    .showOtherOption(true);

  form.addMultipleChoiceItem()
    .setTitle('你通常如何帶寵物前往目的地？ How do you usually travel with your pet?')
    .setChoiceValues([
      '步行 On foot',
      '私家車 Private car',
      '寵物的士／寵物專車 Pet taxi / pet van',
      '的士 Taxi',
      '渡輪 Ferry',
    ])
    .showOtherOption(true);

  // ---------- 第 3 部分：設施及意見（所有人） ----------
  const opinionSection = form.addPageBreakItem()
    .setTitle('寵物友善設施 Pet-friendly facilities');

  form.addGridItem()
    .setTitle('以下設施對你有多重要？ How important are the following facilities to you?')
    .setRows([
      '寵物飲水設施 Pet water stations',
      '狗糞收集箱 Dog waste bins',
      '遮蔭及休息處 Shade and rest areas',
      '寵物公園／放繩區 Pet gardens / off-leash areas',
      '寵物友善餐廳及商店 Pet-friendly restaurants and shops',
      '清晰的寵物規例標示 Clear signage on pet rules',
      '寵物友善公共交通 Pet-friendly public transport',
    ])
    .setColumns(['1 不重要 Not important', '2', '3', '4', '5 非常重要 Very important'])
    .setRequired(true);

  form.addScaleItem()
    .setTitle('整體而言，你認為香港對寵物有多友善？ Overall, how pet-friendly do you think Hong Kong is?')
    .setBounds(1, 5)
    .setLabels('非常不友善 Very unfriendly', '非常友善 Very friendly')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('你支持增加更多容許寵物進入的公共空間嗎？ Do you support opening more public spaces to pets?')
    .setChoiceValues(['非常支持 Strongly support', '支持 Support', '中立 Neutral', '反對 Oppose', '非常反對 Strongly oppose'])
    .setRequired(true);

  // ---------- 第 4 部分：活動意向 ----------
  form.addPageBreakItem()
    .setTitle('寵物友善活動 Pet-friendly events');

  form.addScaleItem()
    .setTitle('你有興趣參加寵物友善的步行或行山活動嗎？ How interested are you in pet-friendly walking or hiking events?')
    .setBounds(1, 5)
    .setLabels('完全沒有興趣 Not interested', '非常有興趣 Very interested')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('你偏好的活動距離 Preferred event distance')
    .setChoiceValues(['3 公里以下 Under 3 km', '3–5 公里 3–5 km', '5–10 公里 5–10 km', '10 公里以上 Over 10 km']);

  form.addCheckboxItem()
    .setTitle('你偏好的活動時間 Preferred event time')
    .setChoiceValues(['平日早上 Weekday morning', '平日晚上 Weekday evening', '週末早上 Weekend morning', '週末下午 Weekend afternoon', '週末傍晚 Weekend evening']);

  form.addMultipleChoiceItem()
    .setTitle('你願意為一次寵物友善活動支付多少報名費？ How much would you pay for a pet-friendly event?')
    .setChoiceValues(['免費 Free only', '港幣 $100 以下 Under HK$100', '港幣 $100–$200', '港幣 $200–$300', '港幣 $300 以上 Over HK$300']);

  form.addParagraphTextItem()
    .setTitle('你會推薦哪些寵物友善的地點、餐廳或路線？ Any pet-friendly places, restaurants or routes you would recommend?');

  form.addParagraphTextItem()
    .setTitle('其他意見或建議 Other comments or suggestions');

  // ---------- 第 5 部分：聯絡（選填） ----------
  form.addPageBreakItem()
    .setTitle('接收活動資訊（選填）Event updates (optional)');

  form.addTextItem()
    .setTitle('電郵地址 Email address')
    .setHelpText('如欲收到寵物友善活動資訊，請留下電郵。If you would like to hear about pet-friendly events, leave your email.')
    .setValidation(FormApp.createTextValidation().requireTextIsEmail().build());

  form.addCheckboxItem()
    .setTitle('個人資料收集聲明 Personal data consent')
    .setHelpText(
      '你提供的電郵只會用作發送活動資訊，你可隨時要求取消訂閱或刪除資料。' +
      'Your email will only be used to send event updates. You may unsubscribe or request deletion at any time.'
    )
    .setChoiceValues(['我同意以上聲明 I agree to the above']);

  hasPet.setChoices([
    hasPet.createChoice('有 Yes', petSection),
    hasPet.createChoice('沒有，但計劃飼養 No, but planning to', opinionSection),
    hasPet.createChoice('沒有 No', opinionSection),
  ]);

  const sheet = SpreadsheetApp.create('香港寵物友善環境調查 回覆 Responses');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  Logger.log('填寫連結 Public link: ' + form.getPublishedUrl());
  Logger.log('編輯連結 Edit link: ' + form.getEditUrl());
  Logger.log('回覆試算表 Responses sheet: ' + sheet.getUrl());
}
