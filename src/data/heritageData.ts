import type {
  EthicalPrinciple,
  HeritageSite,
  HistoricalEra,
  MemorialTribute,
  TypologyInfo,
} from '../types/heritage';

export const HERO_IMAGE_URL = '/assets/real/hero_doan_mon.jpg';

export const HISTORICAL_ERAS: {
  id: HistoricalEra;
  periodLabel: string;
  title: string;
  summary: string;
}[] = [
  {
    id: 'all',
    periodLabel: '968 – Nay',
    title: 'Toàn bộ dòng chảy lịch sử',
    summary: 'Kết nối xuyên suốt mọi giai đoạn lịch sử dựng nước, giữ nước và hòa bình tại Việt Nam.',
  },
  {
    id: 'foundation-colonial',
    periodLabel: '968 – 1954',
    title: 'Lập quốc & Chống thực dân',
    summary: 'Từ cố đô tự chủ đến những nhà tù thuộc địa và chiến thắng Điện Biên Phủ.',
  },
  {
    id: 'reunification-war',
    periodLabel: '1954 – 1975',
    title: 'Kháng chiến & Thống nhất',
    summary: 'Ký ức tuyến lửa Trường Sơn, địa đạo thép, thành cổ và khát vọng non sông liền một dải.',
  },
  {
    id: 'peace-remembrance',
    periodLabel: '1975 – Nay',
    title: 'Bảo vệ & Khát vọng Hòa bình',
    summary: 'Tưởng niệm nạn nhân chiến tranh, bảo vệ biên giới Tây Nam và gìn giữ hòa bình.',
  },
];

export const DARK_TOURISM_TYPOLOGIES: TypologyInfo[] = [
  {
    id: 'war',
    index: '01',
    title: 'Di tích Chiến tranh',
    subtitle: 'Chiến trường & Chứng tích Kháng chiến',
    description:
      'Những không gian từng diễn ra các trận đánh khốc liệt, hệ thống hầm hào phòng thủ hoặc thành lũy cổ xưa, giúp hậu thế thấu hiểu cái giá của hòa bình và độc lập dân tộc.',
    exemplars: 'Tiêu biểu: Đồi A1 Điện Biên Phủ, Thành cổ Quảng Trị, Địa đạo Củ Chi',
  },
  {
    id: 'prison',
    index: '02',
    title: 'Di tích Nhà tù & Giam giữ',
    subtitle: 'Ký ức Kiên trung & Phẩm giá Con người',
    description:
      'Các cơ sở giam giữ thời thuộc địa và chiến tranh, nơi lưu giữ chứng tích về tinh thần bất khuất, lòng quả cảm và bài học cảnh tỉnh trước mọi hình thức áp bức.',
    exemplars: 'Tiêu biểu: Hỏa Lò, Sơn La, Buôn Ma Thuột, Côn Đảo, Phú Quốc',
  },
  {
    id: 'disaster',
    index: '03',
    title: 'Vùng Đất Thảm họa',
    subtitle: 'Bài học Nhân loại & Tái sinh từ Đổ nát',
    description:
      'Những vùng đất từng hứng chịu thảm sát thường dân, bom đạn hủy diệt hoặc biến cố lịch sử đau thương, nay trở thành biểu tượng kêu gọi bảo vệ sự sống và lương tri.',
    exemplars: 'Tiêu biểu: Khu chứng tích Sơn Mỹ (Quảng Ngãi), Nhà mồ Ba Chúc (An Giang)',
  },
  {
    id: 'memorial',
    index: '04',
    title: 'Không gian Tưởng niệm',
    subtitle: 'Đài Tri ân & Di sản Tâm linh Lịch sử',
    description:
      'Các đền đài, cố đô, hang đá thiêng và bảo tàng ký ức được kiến tạo để tưởng niệm tiền nhân, kết nối dòng chảy lịch sử dựng nước và giữ nước qua nhiều thế kỷ.',
    exemplars: 'Tiêu biểu: Ngã ba Đồng Lộc, Hang Tám Cô, Bảo tàng Chứng tích',
  },
];

export const HERITAGE_SITES: HeritageSite[] = [
  {
    id: 'hoa-lo',
    name: 'Di tích Nhà tù Hỏa Lò',
    location: 'Quận Hoàn Kiếm, Hà Nội',
    country: 'Việt Nam',
    vietnamZone: 'north',
    vietnamZoneLabel: 'Miền Bắc',
    era: 'foundation-colonial',
    coordinates: { lat: 21.0253, lng: 105.8465 },
    category: 'prison',
    categoryLabel: 'Di tích Nhà tù & Giam giữ',
    period: '1896 – 1973',
    imageUrl: '/assets/aistudio/nh__t__h_a_l__6bf103e4.jpg',
    imageCaption: 'Mặt tiền Nhà tù Hỏa Lò (Maison Centrale) với cổng vòm đen, tường vàng và cửa chớp xanh tại Hà Nội.',
    summary:
      'Được thực dân Pháp xây dựng năm 1896 với tên gọi Maison Centrale, Hỏa Lò là chứng nhân cho ý chí kiên cường của các chiến sĩ yêu nước Việt Nam qua nhiều thế hệ.',
    historicalStory: [
      'Năm 1896, chính quyền thực dân Pháp phá dỡ làng nghề gốm Phụ Khánh để xây dựng nhà tù lớn bậc nhất Đông Dương nhằm giam cầm các sĩ phu và nhà cách mạng Việt Nam. Cái tên "Hỏa Lò" bắt nguồn từ truyền thống làm lò nung đất sét của ngôi làng cổ xưa.',
      'Trong suốt gần nửa thế kỷ dưới chế độ thực dân, nơi đây từng giam giữ nhiều nhà lãnh đạo và chí sĩ yêu nước như Phan Bội Châu, Nguyễn Văn Cừ, Trường Chinh, Hoàng Văn Thụ. Từ năm 1964 đến 1973, khu vực này tiếp tục được sử dụng để giam giữ phi công Mỹ bị bắn rơi tại miền Bắc.',
    ],
    historicalReflection:
      'Từ bóng tối xà lim, khát vọng tự do chưa bao giờ tắt—biến nơi giam cầm thành trường học cách mạng của lòng quả cảm.',
    highlights: [
      {
        title: 'Khu xà lim tử hình & Máy chém thời thuộc địa',
        detail:
          'Không gian tái hiện chân thực điều kiện giam giữ khắc nghiệt cùng hiện vật nguyên gốc từng chứng kiến những giờ phút cuối cùng của các chiến sĩ cách mạng.',
      },
      {
        title: 'Cây bàng cổ thụ trong sân trại giam',
        detail:
          'Cây bàng trăm tuổi từng che bóng mát, cung cấp lá và quả làm thuốc chữa bệnh cho tù nhân chính trị trong những năm tháng thiếu thốn.',
      },
      {
        title: 'Chương trình trải nghiệm đêm "Đêm thiêng liêng"',
        detail:
          'Hành trình tham quan chuyên đề kết hợp âm thanh, ánh sáng và hoạt cảnh sân khấu hóa giàu cảm xúc vào các buổi tối cuối tuần.',
      },
    ],
    practicalInfo: {
      address: 'Số 1 phố Hỏa Lò, phường Trần Hưng Đạo, quận Hoàn Kiếm, Hà Nội',
      openingHours: '08:00 – 17:00 hằng ngày (kể cả ngày lễ, Tết)',
      ticketPrice: '50.000 VNĐ / người lớn · Giảm 50% cho học sinh, sinh viên, người cao tuổi',
      idealDuration: '1,5 – 2,5 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục gọn gàng, kín đáo, lịch sự; tránh mặc quần short quá ngắn hoặc áo hở vai.',
      photography: 'Được phép chụp ảnh không dùng đèn flash tại hầu hết khu trưng bày; không tự ý chạm vào hiện vật.',
      guideService: 'Có hệ thống thuyết minh tự động (Audio Guide) đa ngôn ngữ với giá thuê khoảng 50.000 VNĐ/máy.',
      specialNote: 'Giữ âm lượng nhỏ nhẹ, không cười đùa lớn tiếng tại khu vực phòng giam tối và đài tưởng niệm.',
    },
  },
  {
    id: 'nan-doi-1945',
    name: 'Đài tưởng niệm nạn nhân nạn đói năm 1945',
    location: 'Quận Hai Bà Trưng, Hà Nội',
    country: 'Việt Nam',
    vietnamZone: 'north',
    vietnamZoneLabel: 'Miền Bắc',
    era: 'foundation-colonial',
    coordinates: { lat: 20.9964, lng: 105.8622 },
    category: 'memorial',
    categoryLabel: 'Không gian Tưởng niệm',
    period: '1945 – 1951',
    imageUrl: '/assets/real/nan_doi_1945.jpg',
    imageCaption: 'Bia tưởng niệm đồng bào chết vì oanh tạc và nạn đói 1944–1945 tại khu Hợp Thiện, quận Hai Bà Trưng, Hà Nội.',
    summary:
      'Chứng tích duy nhất tại Thủ đô lưu giữ ký ức về thảm họa nạn đói năm Ất Dậu 1945 cướp đi sinh mạng của khoảng hai triệu đồng bào miền Bắc – Bắc Trung Bộ.',
    historicalStory: [
      'Đầu năm 1945, do chính sách vơ vét lương thực, bắt nhổ lúa trồng đay phục vụ chiến tranh của phát xít Nhật cùng sự bóc lột của thực dân Pháp và thiên tai mất mùa, nạn đói khủng khiếp đã xảy ra tại 32 tỉnh Bắc Bộ và Bắc Trung Bộ.',
      'Tại Hà Nội, những người tình nguyện thuộc Hội Hợp Thiện đã chắt chiu dựng nên các điểm thu gom thi hài người chết đói trên khắp đường phố đưa về an táng tập trung tại khu nghĩa trang Hợp Thiện (nay thuộc ngõ 559 Kim Ngưu). Năm 1951, Nhà tưởng niệm cùng bia khắc đôi câu đối của cụ Vũ Tuấn Sán được dựng lên để tưởng niệm hương linh các nạn nhân.',
    ],
    historicalReflection:
      'Dưới bóng cây cổ thụ giữa lòng phố thị hôm nay, từng bát hương lặng lẽ nhắc nhở bài học về giá trị của độc lập, tự chủ lương thực và tình người trong hoạn nạn.',
    highlights: [
      {
        title: 'Nhà tưởng niệm & Hố chôn tập thể năm 1945',
        detail:
          'Công trình ba gian mái ngói cổ trang nghiêm lưu giữ phần mộ tập thể của hàng nghìn nạn nhân nạn đói năm Ất Dậu.',
      },
      {
        title: 'Văn bia và đôi câu đối tưởng niệm',
        detail:
          'Những dòng khắc đá sâu sắc ca ngợi tinh thần tương thân tương ái của người dân Hà Nội trong những ngày khốn khó nhất.',
      },
      {
        title: 'Không gian sinh hoạt ký ức lịch sử cộng đồng',
        detail:
          'Nơi người dân Thủ đô và các nhà nghiên cứu thường xuyên dâng hương vào dịp rằm tháng Giêng và ngày 27/7 hằng năm.',
      },
    ],
    practicalInfo: {
      address: 'Ngõ 559 phố Kim Ngưu (khu Hợp Thiện xưa), phường Vĩnh Tuy, quận Hai Bà Trưng, Hà Nội',
      openingHours: '07:30 – 17:00 hằng ngày (có người trông coi di tích tại ngõ)',
      ticketPrice: 'Miễn phí vé vào viếng',
      idealDuration: '45 phút – 1 tiếng',
    },
    guidelines: {
      dressCode: 'Ăn mặc chỉnh tề, kín đáo khi bước vào khuôn viên nhà tưởng niệm.',
      photography: 'Chụp ảnh giữ thái độ trang nghiêm, không làm ồn ảnh hưởng tới khu dân cư và người đến thắp hương.',
      guideService: 'Có thể liên hệ người trông coi di tích hoặc tìm hiểu trước tư liệu lịch sử Hội Hợp Thiện.',
      specialNote: 'Khu di tích nằm sâu trong ngõ nhỏ yên tĩnh của Hà Nội, nên giữ trật tự và đi nhẹ nói khẽ.',
    },
  },
  {
    id: 'son-la',
    name: 'Di tích Quốc gia đặc biệt Nhà tù Sơn La',
    location: 'Đồi Khau Cả, TP. Sơn La',
    country: 'Việt Nam',
    vietnamZone: 'north',
    vietnamZoneLabel: 'Miền Bắc',
    era: 'foundation-colonial',
    coordinates: { lat: 21.3267, lng: 103.9036 },
    category: 'prison',
    categoryLabel: 'Di tích Nhà tù & Giam giữ',
    period: '1908 – 1952',
    imageUrl: '/assets/aistudio/nh__t__s_n_la_591870f6.jpg',
    imageCaption: 'Khuôn viên trại giam và tháp canh lợp ngói cổ tại Di tích Quốc gia đặc biệt Nhà tù Sơn La.',
    summary:
      'Nhà ngục vùng rừng thiêng nước độc được xây dựng năm 1908 trên đỉnh đồi Khau Cả, nơi ươm mầm lý tưởng cách mạng cùng biểu tượng cây đào Tô Hiệu bất tử.',
    historicalStory: [
      'Năm 1908, thực dân Pháp xây dựng Nhà tù Sơn La tại khu vực hiểm trở nhằm lợi dụng khí hậu khắc nghiệt, bệnh sốt rét rừng để đày ải và thủ tiêu ý chí của các chiến sĩ yêu nước. Trong giai đoạn 1930–1945, nơi đây từng giam giữ hơn 1.000 lượt tù nhân chính trị.',
      'Dưới chế độ lao dịch khổ sai, chi bộ nhà tù do đồng chí Tô Hiệu, Lê Duẩn, Trường Chinh lãnh đạo vẫn bí mật ra tờ báo "Suối Reo", mở lớp học văn hóa và lý luận. Cây đào nhỏ do đồng chí Tô Hiệu tự tay trồng bên góc tường xà lim trước lúc hy sinh (1944) đến nay vẫn nở hoa mỗi độ xuân về.',
    ],
    historicalReflection:
      'Giữa đá núi giá lạnh Tây Bắc, một nhành đào vẫn đơm hoa như minh chứng cho sức sống không thể khuất phục của niềm tin.',
    highlights: [
      {
        title: 'Cây đào Tô Hiệu & Xà lim ngầm',
        detail:
          'Cây đào lịch sử gắn liền tên tuổi nhà cách mạng Tô Hiệu bên cạnh dãy phòng giam chật hẹp xây bằng đá hộc và gạch nung.',
      },
      {
        title: 'Bảo tàng Tổng hợp Tỉnh Sơn La (khuôn viên di tích)',
        detail:
          'Trưng bày bản in tờ báo bí mật "Suối Reo", xiềng sắt và tư liệu về những cuộc vượt ngục huyền thoại năm 1943.',
      },
      {
        title: 'Nghĩa trang Liệt sĩ Nhà tù Sơn La',
        detail:
          'Nơi yên nghỉ của các chiến sĩ cách mạng đã ngã xuống trong những năm tháng bị giam cầm tại ngọn đồi Khau Cả.',
      },
    ],
    practicalInfo: {
      address: 'Đồi Khau Cả, phường Tô Hiệu, thành phố Sơn La, tỉnh Sơn La',
      openingHours: '07:30 – 11:30 và 13:30 – 17:00 hằng ngày',
      ticketPrice: '20.000 VNĐ / người lớn · Học sinh, sinh viên 10.000 VNĐ',
      idealDuration: '1,5 – 2 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục kín đáo, ấm áp vào mùa đông Tây Bắc; đi giày đế bằng thuận tiện di chuyển trên lối đá dốc.',
      photography: 'Chụp ảnh tự do tại khuôn viên di tích; giữ thái độ nghiêm trang khi chụp ảnh bên cây đào Tô Hiệu và khu mộ.',
      guideService: 'Có hướng dẫn viên của Bảo tàng Sơn La thuyết minh theo yêu cầu tại cổng đón tiếp.',
      specialNote: 'Không bẻ cành, ngắt hoa đào lịch sử hoặc khắc viết lên các bức tường đá cổ của trại giam.',
    },
  },
  {
    id: 'dien-bien-phu',
    name: 'Cụm di tích Điện Biên Phủ — Đồi A1',
    location: 'Thành phố Điện Biên Phủ, tỉnh Điện Biên',
    country: 'Việt Nam',
    vietnamZone: 'north',
    vietnamZoneLabel: 'Miền Bắc',
    era: 'foundation-colonial',
    coordinates: { lat: 21.3878, lng: 103.0217 },
    category: 'war',
    categoryLabel: 'Di tích Chiến tranh',
    period: '1953 – 1954',
    imageUrl: '/assets/aistudio/_i_n_bi_n_ph__cd0a9715.jpg',
    imageCaption: 'Bậc đá từ Đồi D1 nhìn xuống thung lũng Mường Thanh, Điện Biên Phủ trong ánh chiều.',
    summary:
      'Cứ điểm trọng yếu bậc nhất trong tập đoàn cứ điểm Điện Biên Phủ năm 1954, nơi diễn ra 39 ngày đêm chiến đấu quả cảm mở đường tới chiến thắng “lừng lẫy năm châu, chấn động địa cầu”.',
    historicalStory: [
      'Trong chiến dịch Điện Biên Phủ mùa xuân năm 1954, Đồi A1 (Eliane 2) được xem là "chìa khóa" phòng ngự phía Đông của quân đội Pháp. Quân và dân Việt Nam đã kiên trì đào hệ thống giao thông hào bao vây dài hàng trăm kilômét xuyên qua núi đồi Tây Bắc để siết chặt vòng vây.',
      'Đêm 6 tháng 5 năm 1954, tiếng nổ của khối bộc phá gần một tấn đào ngầm trong lòng đất Đồi A1 đã tạo bước ngoặt quyết định cho tổng công kích toàn mặt trận. Ngày nay, hố bộc phá, lô cốt cố thủ, hầm chỉ huy Đờ Cát-xtơ-ri và Nghĩa trang Liệt sĩ A1 vẫn được bảo tồn trang nghiêm.',
    ],
    historicalReflection:
      'Từ những giao thông hào đào bằng tay giữa sương núi Tây Bắc, ý chí độc lập đã làm nên bản anh hùng ca bất tử.',
    highlights: [
      {
        title: 'Hố bộc phá ngàn cân & Chiến hào trên Đồi A1',
        detail:
          'Dấu tích trận đánh then chốt đêm 6/5/1954 cùng đường hầm ngầm dài 49m do công binh Việt Nam bí mật đào suốt 16 ngày đêm.',
      },
      {
        title: 'Nghĩa trang Liệt sĩ Quốc gia Đồi A1',
        detail:
          'Nơi yên nghỉ của 644 anh hùng liệt sĩ đã ngã xuống trong chiến dịch Điện Biên Phủ, nằm ngay dưới chân đồi lịch sử.',
      },
      {
        title: 'Bảo tàng Chiến thắng Lịch sử Điện Biên Phủ',
        detail:
          'Chiêm ngưỡng bức tranh Panorama khổng lồ tái hiện toàn cảnh 56 ngày đêm khoét núi ngủ hầm cùng hơn 1.000 hiện vật gốc.',
      },
    ],
    practicalInfo: {
      address: 'Phường Mường Thanh, thành phố Điện Biên Phủ, tỉnh Điện Biên',
      openingHours: '07:00 – 17:30 hằng ngày',
      ticketPrice: '25.000 VNĐ / điểm di tích (Đồi A1, Hầm Đờ Cát) · 100.000 VNĐ vé Bảo tàng Chiến thắng',
      idealDuration: '2,5 – 3,5 tiếng cho cụm Đồi A1, Nghĩa trang và Bảo tàng',
    },
    guidelines: {
      dressCode: 'Trang phục gọn gàng, lịch sự; nên đi giày thể thao đế bám tốt khi leo bậc thang đá lên đỉnh Đồi A1.',
      photography: 'Chụp ảnh tự do ngoài trời; không sử dụng đèn flash trong khu trưng bày tranh Panorama và hiện vật bảo tàng.',
      guideService: 'Có hướng dẫn viên tại Đồi A1 và Bảo tàng Chiến thắng hỗ trợ thuyết minh chi tiết diễn biến 56 ngày đêm.',
      specialNote: 'Nên kết hợp viếng Nghĩa trang Liệt sĩ A1 vào sáng sớm hoặc chiều muộn với hương hoa giản dị, giữ trật tự tuyệt đối.',
    },
  },
  {
    id: 'cang-bac-me',
    name: 'Di tích Căng Bắc Mê',
    location: 'Huyện Bắc Mê, tỉnh Hà Giang (giáp Tuyên Quang)',
    country: 'Việt Nam',
    vietnamZone: 'north',
    vietnamZoneLabel: 'Miền Bắc',
    era: 'foundation-colonial',
    coordinates: { lat: 22.7717, lng: 105.2494 },
    category: 'prison',
    categoryLabel: 'Di tích Nhà tù & Giam giữ',
    period: '1938 – 1945',
    imageUrl: '/assets/real/cang_bac_me_2.jpg',
    imageCaption: 'Toàn cảnh Di tích Căng Bắc Mê ẩn mình trên sườn đồi xanh bên dòng sông Gâm uốn lượn, Hà Giang.',
    summary:
      'Đồn binh và trại giam biệt lập dựng bên bờ sông Gâm từ năm 1938 nhằm giam giữ, đày ải các chiến sĩ cách mạng giữa vùng núi rừng hiểm trở cực Bắc.',
    historicalStory: [
      'Lợi dụng địa thế núi cao vực thẳm và đường sá cách trở ở vùng ngã ba sông Gâm – giáp ranh Hà Giang và Tuyên Quang, thực dân Pháp thiết lập Căng Bắc Mê năm 1938 để cô lập hoàn toàn tù nhân chính trị với phong trào cách mạng đồng bằng.',
      'Trong giai đoạn 1939–1942, nhiều cán bộ kiên trung như Xuân Thủy, Lê Giản, Trần Hiệu, Nguyễn Công Hòa từng bị giam cầm tại đây. Vượt lên sốt rét rừng và khổ sai, các chiến sĩ đã tổ chức ra báo bí mật "Tiếng Sông Gâm", mở lớp lý luận và biến căng tù thành nơi rèn giũa bản lĩnh cách mạng.',
    ],
    historicalReflection:
      'Giữa sương mù triền núi sông Gâm, những bức tường đá xám vẫn lặng lẽ kể lại câu chuyện về ý chí tự do không thể giam cầm.',
    highlights: [
      {
        title: 'Khu tường đá, nhà ngục & vọng gác cổ trên sườn đồi',
        detail:
          'Hệ thống tường thành đá hộc xây bằng vôi vữa truyền thống, nay phủ rêu phong cổ kính nhìn thẳng xuống dòng sông Gâm xanh biếc.',
      },
      {
        title: 'Cổng vòm đồn Pháp & Khu giam giữ chính trị phạm',
        detail:
          'Dấu tích khu nhà giam chật hẹp nơi tù nhân vừa chịu xiềng xích vừa bí mật sáng tác báo tay và sinh hoạt chi bộ.',
      },
      {
        title: 'Điểm ngắm cảnh thung lũng sông Gâm – Bắc Mê',
        detail:
          'Khung cảnh thiên nhiên hùng vĩ tương phản sâu sắc với ký ức khắc nghiệt của một nhà tù vùng sơn cước.',
      },
    ],
    practicalInfo: {
      address: 'Thôn Đồn Điền, xã Yên Cường, huyện Bắc Mê, tỉnh Hà Giang (cách TP. Hà Giang khoảng 55 km theo QL34)',
      openingHours: '07:30 – 17:00 hằng ngày',
      ticketPrice: 'Miễn phí tham quan (nên đăng ký trước nếu đi theo đoàn đông)',
      idealDuration: '1 – 1,5 tiếng',
    },
    guidelines: {
      dressCode: 'Mặc trang phục gọn gàng, giày thể thao bám tốt vì đường lên di tích có bậc đá dốc và trơn vào mùa mưa.',
      photography: 'Chụp ảnh giữ thái độ trân trọng di tích; không leo trèo lên các đoạn tường đá cũ đã xuống cấp.',
      guideService: 'Có thể liên hệ Phòng Văn hóa huyện Bắc Mê hoặc Bảo tàng tỉnh Hà Giang hỗ trợ thuyết minh đoàn.',
      specialNote: 'Đoạn đường núi quanh co dọc sông Gâm nên di chuyển vào ban ngày để bảo đảm an toàn.',
    },
  },
  {
    id: 'hoa-lu',
    name: 'Di tích Lịch sử Cố đô Hoa Lư',
    location: 'Huyện Hoa Lư, tỉnh Ninh Bình',
    country: 'Việt Nam',
    vietnamZone: 'north',
    vietnamZoneLabel: 'Miền Bắc',
    era: 'foundation-colonial',
    coordinates: { lat: 20.2856, lng: 105.9089 },
    category: 'memorial',
    categoryLabel: 'Không gian Tưởng niệm',
    period: '968 – 1010',
    imageUrl: '/assets/aistudio/c_____Hoa_L__2193a3d3.jpg',
    imageCaption: 'Cầu đá bắc qua hào nước dẫn vào cổng Tam quan Cố đô Hoa Lư giữa núi đá vôi Tràng An.',
    summary:
      'Kinh đô đầu tiên của nhà nước phong kiến trung ương tập quyền Việt Nam, nơi lưu giữ ký ức về công cuộc dẹp loạn 12 sứ quân, kháng Tống bình Chiêm và nền tự chủ Đại Cồ Việt.',
    historicalStory: [
      'Năm 968, sau khi dẹp yên loạn 12 sứ quân, Đinh Bộ Lĩnh lên ngôi Hoàng đế, đặt quốc hiệu Đại Cồ Việt và chọn vùng thung lũng núi đá vôi hiểm trở Hoa Lư làm kinh đô. Hệ thống thành quách kết hợp tường nhân tạo và vách núi tự nhiên tạo nên thế phòng thủ vững chãi.',
      'Qua các triều đại Đinh, Tiền Lê và buổi đầu nhà Lý (968–1010), Hoa Lư chứng kiến nhiều bước ngoặt sinh tử của dân tộc, đặc biệt là cuộc kháng chiến chống quân Tống xâm lược năm 981 do vua Lê Đại Hành chỉ huy. Ngày nay, vùng đất là không gian tưởng niệm tôn nghiêm gắn liền quần thể Di sản Thế giới Tràng An.',
    ],
    historicalReflection:
      'Quá khứ nghìn năm lặng lẽ trong rêu phong nhắc nhớ về bản lĩnh tự cường từ thuở bình minh lập quốc.',
    highlights: [
      {
        title: 'Đền thờ Vua Đinh Tiên Hoàng & Vua Lê Đại Hành',
        detail:
          'Kiến trúc gỗ chạm khắc tinh xảo thế kỷ XVII trên nền hoàng cung xưa, bảo tồn long sàng đá và nhiều cổ vật quý.',
      },
      {
        title: 'Khu trưng bày khảo cổ nền móng cung điện thế kỷ X',
        detail:
          'Những viên gạch khắc chữ "Đại Việt Quốc Quân Thành Chuyên" chứng minh trình độ kỹ thuật xây dựng kinh thành cổ.',
      },
      {
        title: 'Núi Mã Yên & Lăng mộ Vua Đinh',
        detail:
          'Đỉnh núi có hình yên ngựa nhìn bao quát toàn bộ thung lũng kinh thành Trường Yên cổ kính.',
      },
    ],
    practicalInfo: {
      address: 'Xã Trường Yên, huyện Hoa Lư, tỉnh Ninh Bình',
      openingHours: '07:00 – 17:00 hằng ngày',
      ticketPrice: '20.000 VNĐ / người lớn',
      idealDuration: '1,5 – 2 tiếng',
    },
    guidelines: {
      dressCode: 'Vì là khu vực đền thờ lịch sử linh thiêng, du khách cần mặc áo có tay, quần hoặc váy dài qua đầu gối.',
      photography: 'Không quay phim, chụp ảnh trực diện vào ban thờ chính điện tại hai ngôi đền.',
      guideService: 'Có thuyết minh viên địa phương tại cổng đền giúp giải mã ý nghĩa các bức chạm gỗ và bia đá cổ.',
      specialNote: 'Đi nhẹ nói khẽ trong nội tự đền thờ và giữ gìn vệ sinh cảnh quan núi đá Tràng An xung quanh.',
    },
  },
  {
    id: 'dong-loc',
    name: 'Khu di tích Quốc gia đặc biệt Ngã ba Đồng Lộc',
    location: 'Huyện Can Lộc, tỉnh Hà Tĩnh',
    country: 'Việt Nam',
    vietnamZone: 'central',
    vietnamZoneLabel: 'Miền Trung',
    era: 'reunification-war',
    coordinates: { lat: 18.3958, lng: 105.7364 },
    category: 'memorial',
    categoryLabel: 'Không gian Tưởng niệm',
    period: '1965 – 1972',
    imageUrl: '/assets/aistudio/ng__ba___ng_l_c_b77e4dea.jpg',
    imageCaption: 'Tượng đài chiến thắng bằng đá và tháp chuông Hòa bình giữa đồi thông Ngã ba Đồng Lộc.',
    summary:
      'Yết hầu giao thông huyền thoại trên tuyến đường Trường Sơn chi viện miền Nam, nơi 10 nữ thanh niên xung phong Tiểu đội 4 đã anh dũng hy sinh ở tuổi đôi mươi vào chiều 24/7/1968.',
    historicalStory: [
      'Nằm trên giao điểm độc đạo của tuyến đường 15A và tỉnh lộ 2 qua thung lũng hẹp Hà Tĩnh, Ngã ba Đồng Lộc từng được ví như "tọa độ lửa" khi hứng chịu gần 50.000 quả bom các loại suốt những năm kháng chiến chống Mỹ. Mỗi mét vuông đất nơi đây từng gánh chịu trung bình ba quả bom tấn.',
      'Chiều ngày 24 tháng 7 năm 1968, khi đang san lấp hố bom để thông đường cho đoàn xe ra tiền tuyến, cả 10 cô gái trẻ thuộc Tiểu đội 4, Đại đội 552 Thanh niên xung phong đã hy sinh sau một trận bom dữ dội. Sự ra đi của các chị trở thành biểu tượng bất tử về tuổi trẻ và đức hy sinh của phụ nữ Việt Nam.',
    ],
    historicalReflection:
      'Mười đóa hoa trinh trắng giữa đồi thông Hà Tĩnh nhắc thế hệ hôm nay biết trân quý từng con đường bình yên.',
    highlights: [
      {
        title: 'Khu mộ 10 nữ anh hùng liệt sĩ Thanh niên xung phong',
        detail:
          'Mười phần mộ đá trắng xếp thẳng hàng bên sườn đồi xanh mát, luôn nghi ngút hương thơm và hoa cúc trắng của du khách cả nước.',
      },
      {
        title: 'Hố bom lịch sử chiều 24/7/1968 & Nhà bia Tưởng niệm',
        detail:
          'Vị trí căn hầm chữ A nơi các nữ chiến sĩ làm nhiệm vụ san đường cùng nhà bia ghi danh hàng nghìn liệt sĩ Thanh niên xung phong toàn quốc.',
      },
      {
        title: 'Tháp chuông Hòa bình & Nhà truyền thống',
        detail:
          'Nơi lưu giữ những kỷ vật mộc mạc như chiếc lược, cuốn nhật ký, bức thư chưa kịp gửi của chị Võ Thị Tần.',
      },
    ],
    practicalInfo: {
      address: 'Thị trấn Đồng Lộc, huyện Can Lộc, tỉnh Hà Tĩnh',
      openingHours: '07:00 – 17:30 hằng ngày',
      ticketPrice: 'Miễn phí vé vào cổng (du khách tự túc hương hoa kính viếng)',
      idealDuration: '1,5 – 2 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục kín đáo, lịch sự, trang nhã; phù hợp với không gian tâm linh và nghĩa trang liệt sĩ.',
      photography: 'Không tạo dáng phản cảm bên khu mộ; hạn chế quay phim, chụp ảnh cận mặt khách đang dâng hương cầu nguyện.',
      guideService: 'Có đội ngũ thuyết minh viên của Ban Quản lý Khu di tích phục vụ tại Nhà truyền thống và khu mộ.',
      specialNote: 'Du khách thường mang theo hoa cúc trắng, bồ kết, gương lược nhỏ hoặc trái cây tươi thay cho vàng mã.',
    },
  },
  {
    id: 'truong-bon',
    name: 'Khu di tích lịch sử Truông Bồn',
    location: 'Huyện Đô Lương, tỉnh Nghệ An',
    country: 'Việt Nam',
    vietnamZone: 'central',
    vietnamZoneLabel: 'Miền Trung',
    era: 'reunification-war',
    coordinates: { lat: 18.8878, lng: 105.4750 },
    category: 'memorial',
    categoryLabel: 'Không gian Tưởng niệm',
    period: '1964 – 1968',
    imageUrl: '/assets/real/truong_bon.jpg',
    imageCaption: 'Toàn cảnh Khu di tích lịch sử Quốc gia Truông Bồn với quảng trường, đài tưởng niệm và nhà truyền thống tại Đô Lương, Nghệ An.',
    summary:
      'Cung đường huyết mạch trên tuyến 15A hứng chịu gần 19.000 quả bom trong kháng chiến, nơi 13 chiến sĩ Thanh niên xung phong Tiểu đội 2 anh dũng hy sinh chỉ vài giờ trước lệnh ngừng ném bom miền Bắc ngày 31/10/1968.',
    historicalStory: [
      'Nằm trên cung đèo dốc dài khoảng 5 km thuộc xã Mỹ Sơn (Đô Lương, Nghệ An), Truông Bồn từng là "túi bom" khốc liệt chặn tuyến vận tải chi viện từ hậu phương lớn miền Bắc vào chiến trường miền Nam.',
      'Rạng sáng ngày 31 tháng 10 năm 1968, khi chỉ còn vài giờ nữa là hiệp định ngừng ném bom miền Bắc có hiệu lực, 14 chiến sĩ "Tiểu đội thép" (Tiểu đội 2, Đại đội 317) vẫn ra mặt đường san lấp hố bom thông xe. Loạt bom bất ngờ lúc 6 giờ 10 phút đã cướp đi sinh mạng của 13 người trẻ tuổi đôi mươi—11 cô gái và 2 chàng trai—để lại khúc tráng ca bất tử về lòng yêu nước.',
    ],
    historicalReflection:
      'Chỉ cách bình minh hòa bình đúng một buổi sáng, sự hy sinh của mười ba người con Xứ Nghệ đã hóa thành ngọn lửa bất diệt trên dãy Trường Sơn.',
    highlights: [
      {
        title: 'Khu mộ tập thể & Đài Tưởng niệm 13 liệt sĩ TNXP',
        detail:
          'Không gian tưởng niệm trang nghiêm nằm trên đỉnh đồi thông, lưu danh 13 chiến sĩ Tiểu đội 2 cùng 1.240 liệt sĩ đã hy sinh trên tuyến Truông Bồn.',
      },
      {
        title: 'Nhà truyền thống & Kỷ vật Tiểu đội thép',
        detail:
          'Trưng bày chiếc khăn tay thêu hoa, bức ảnh cưới chưa kịp trao và lá thư hẹn ngày về của các nữ thanh niên xung phong.',
      },
      {
        title: 'Đoạn đường chiến lược 15A & Hầm trú ẩn cũ',
        detail:
          'Dấu tích hố bom và căn hầm đất bên triền đồi giúp hình dung sự khốc liệt của tuyến lửa năm 1968.',
      },
    ],
    practicalInfo: {
      address: 'Xã Mỹ Sơn, huyện Đô Lương, tỉnh Nghệ An (cách TP. Vinh khoảng 35 km về phía Tây Bắc)',
      openingHours: '07:00 – 17:30 hằng ngày',
      ticketPrice: 'Miễn phí vé vào cổng (hỗ trợ đặt lễ dâng hương qua Ban Quản lý Khu di tích)',
      idealDuration: '1,5 – 2 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục lịch sự, trang nhã, kín đáo; phù hợp không gian nghĩa trang và đền thờ tưởng niệm.',
      photography: 'Không cười đùa hoặc tạo dáng phản cảm bên khu mộ tập thể và nhà bia ghi danh.',
      guideService: 'Ban Quản lý Khu di tích có đội ngũ thuyết minh viên kể rất xúc động câu chuyện về từng kỷ vật của 13 liệt sĩ.',
      specialNote: 'Khách viếng thường mang theo hoa cúc trắng, hoa huệ và nén hương thơm thành kính.',
    },
  },
  {
    id: 'hang-tam-co',
    name: 'Hang Tám Cô — Đường 20 Quyết Thắng',
    location: 'Vườn Quốc gia Phong Nha – Kẻ Bàng, Quảng Bình',
    country: 'Việt Nam',
    vietnamZone: 'central',
    vietnamZoneLabel: 'Miền Trung',
    era: 'reunification-war',
    coordinates: { lat: 17.4367, lng: 106.2656 },
    category: 'memorial',
    categoryLabel: 'Không gian Tưởng niệm',
    period: '1966 – 1972',
    imageUrl: '/assets/aistudio/hang_t_m_c__ffa4a85c.jpg',
    imageCaption: 'Bậc đá và đền tưởng niệm Hang Tám Cô trang nghiêm dưới tán rừng Trường Sơn.',
    summary:
      'Hang đá thiêng nằm tại Km16 trên tuyến đường 20 Quyết Thắng xuyên Trường Sơn, nơi tám thanh niên xung phong cùng năm chiến sĩ pháo binh đã vĩnh viễn nằm lại sau trận bom ngày 14/11/1972.',
    historicalStory: [
      'Đường 20 Quyết Thắng được mở xuyên qua dãy núi đá vôi hiểm trở Phong Nha – Kẻ Bàng để nối Đông Trường Sơn với Tây Trường Sơn. Trong chiến dịch đánh phá ác liệt cuối năm 1972, hang đá nhỏ tại Km16 là nơi trú ẩn của đội thanh niên xung phong làm nhiệm vụ thông tuyến.',
      'Chiều 14 tháng 11 năm 1972, loạt bom B-52 đã làm sập khối đá khổng lồ nặng hàng trăm tấn bịt kín cửa hang, giam giữ 8 thanh niên xung phong quê Thanh Hóa bên trong suốt nhiều ngày. Ngày nay, khu vực này trở thành đền tưởng niệm trang nghiêm giữa đại ngàn di sản.',
    ],
    historicalReflection:
      'Tuổi hai mươi của các anh chị đã hóa thành vách đá Trường Sơn để giữ mạch máu giao thông cho ngày thống nhất.',
    highlights: [
      {
        title: 'Hang đá lịch sử Km16 & Khối đá sập nguyên trạng',
        detail:
          'Cửa hang đá nhỏ nép mình bên vách núi dựng đứng, nơi lưu giữ chứng tích bi tráng của 8 thanh niên xung phong.',
      },
      {
        title: 'Đền Tưởng niệm các Anh hùng Liệt sĩ Đường 20 Quyết Thắng',
        detail:
          'Ngôi đền gỗ uy nghiêm nằm liền kề cửa hang, luôn ấm áp khói hương của người dân và du khách hành hương về nguồn.',
      },
      {
        title: 'Đoạn tuyến đường 20 Quyết Thắng xuyên rừng di sản',
        detail:
          'Cung đường lịch sử kết hợp cảnh quan núi đá vôi hùng vĩ của Vườn Quốc gia Phong Nha – Kẻ Bàng.',
      },
    ],
    practicalInfo: {
      address: 'Km16 đường 20 Quyết Thắng, xã Tân Trạch, huyện Bố Trạch, tỉnh Quảng Bình',
      openingHours: '07:00 – 17:30 hằng ngày',
      ticketPrice: 'Miễn phí vé vào khu tưởng niệm',
      idealDuration: '1 – 1,5 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục trang nghiêm, áo có tay và quần dài qua gối khi bước vào đền tưởng niệm.',
      photography: 'Hạn chế chụp ảnh cận cảnh bàn thờ trong hang chính; tắt chuông điện thoại và giữ yên lặng tuyệt đối.',
      guideService: 'Có người trông coi đền và thuyết minh viên theo đoàn từ trung tâm Phong Nha.',
      specialNote: 'Đoạn đường đèo rừng núi có nhiều khúc cua dốc, cần di chuyển cẩn trọng và giữ gìn vệ sinh rừng di sản.',
    },
  },
  {
    id: 'vinh-moc',
    name: 'Địa đạo Vịnh Mốc',
    location: 'Huyện Vĩnh Linh, tỉnh Quảng Trị',
    country: 'Việt Nam',
    vietnamZone: 'central',
    vietnamZoneLabel: 'Miền Trung',
    era: 'reunification-war',
    coordinates: { lat: 17.0747, lng: 107.1108 },
    category: 'war',
    categoryLabel: 'Di tích Chiến tranh',
    period: '1965 – 1972',
    imageUrl: '/assets/aistudio/__a___o_v_nh_m_c_04705c5c.jpg',
    imageCaption: 'Cửa hầm số 3 xây kè đá cuội dưới rặng dừa tại Khu di tích Địa đạo Vịnh Mốc.',
    summary:
      'Công trình làng ngầm kỳ vĩ đào sâu tới 23m trong lòng đất đỏ bazan sát bờ biển Vĩnh Linh, nơi hàng trăm người dân sinh sống suốt gần 2.000 ngày đêm và đón 17 em bé chào đời an toàn.',
    historicalStory: [
      'Trong những năm chiến tranh ác liệt tại giới tuyến Vĩnh Linh, toàn bộ làng mạc trên mặt đất bị đánh phá dữ dội nhằm cắt đứt tuyến chi viện ra đảo Cồn Cỏ và miền Nam.',
      'Từ năm 1965 đến 1967, người dân xã Vĩnh Thạch đã đào hệ thống địa đạo ba tầng dài hơn 2 km dưới lòng đất đỏ bazan với 13 cửa thông ra biển và đồi. Bên trong địa đạo có giếng nước ngọt, hội trường, nhà hộ sinh và phòng học—một kỳ tích của tình làng nghĩa xóm và ý chí bám trụ quê hương.',
    ],
    historicalReflection:
      'Ngay giữa lòng đất tối tăm dưới mưa bom, tiếng khóc chào đời của 17 đứa trẻ đã khẳng định sự sống luôn chiến thắng hủy diệt.',
    highlights: [
      {
        title: 'Hệ thống 3 tầng địa đạo & Nhà hộ sinh dưới lòng đất',
        detail:
          'Lối đi rộng rãi hơn Địa đạo Củ Chi, còn nguyên vẹn các căn hộ gia đình, giếng nước ngọt và phòng sinh lịch sử.',
      },
      {
        title: 'Những cửa hầm hướng thẳng ra biển Cửa Tùng',
        detail:
          'Khoảnh khắc bước ra từ lòng đất tối để đón làn gió biển xanh mát mang lại cảm xúc đối lập sâu sắc về hòa bình.',
      },
      {
        title: 'Nhà trưng bày hiện vật làng hầm Vịnh Mốc',
        detail:
          'Lưu giữ cuốc xẻng, đèn dầu và hình ảnh sinh hoạt thường nhật của nhân dân trong những năm tháng sống dưới lòng đất.',
      },
    ],
    practicalInfo: {
      address: 'Thôn Vịnh Mốc, xã Kim Thạch, huyện Vĩnh Linh, tỉnh Quảng Trị',
      openingHours: '07:00 – 17:00 hằng ngày',
      ticketPrice: '50.000 VNĐ / người lớn · Miễn phí cho trẻ em và đối tượng ưu tiên',
      idealDuration: '1,5 – 2 tiếng',
    },
    guidelines: {
      dressCode: 'Nên mặc đồ gọn nhẹ, thấm hút mồ hôi và mang giày bệt chống trơn vì nền đất trong hầm khá ẩm.',
      photography: 'Chụp ảnh tự do tại cửa hầm và khuôn viên; tránh dùng đèn flash quá mạnh làm chói mắt khách trong đường hầm.',
      guideService: 'Có hướng dẫn viên tại chỗ thuyết minh rất sinh động về đời sống sinh hoạt của người dân dưới lòng đất.',
      specialNote: 'Chú ý cúi đầu tại một số đoạn vòm hầm thấp và không khắc chữ lên vách đất đỏ bazan nguyên bản.',
    },
  },
  {
    id: 'cau-hien-luong',
    name: 'Cầu Hiền Lương – Sông Bến Hải',
    location: 'Vĩnh Linh & Gio Linh, tỉnh Quảng Trị',
    country: 'Việt Nam',
    vietnamZone: 'central',
    vietnamZoneLabel: 'Miền Trung',
    era: 'reunification-war',
    coordinates: { lat: 17.0044, lng: 107.0511 },
    category: 'war',
    categoryLabel: 'Di tích Chiến tranh',
    period: '1954 – 1975',
    imageUrl: '/assets/real/cau_hien_luong.jpg',
    imageCaption: 'Mặt cầu gỗ Cầu Hiền Lương bắc qua sông Bến Hải nhìn qua vạch phân giới lịch sử về phía Kỳ đài bờ Bắc, Quảng Trị.',
    summary:
      'Biểu tượng đau thương của nỗi đau chia cắt đất nước tại Vĩ tuyến 17 suốt 21 năm sau Hiệp định Genève 1954, nay trở thành khúc khải hoàn ca về khát vọng thống nhất non sông.',
    historicalStory: [
      'Theo Hiệp định Genève tháng 7/1954, sông Bến Hải tại vĩ tuyến 17 trở thành ranh giới quân sự tạm thời chia cắt hai miền Nam – Bắc Việt Nam dự kiến trong hai năm trước tổng tuyển cử. Nhưng ranh giới ấy đã kéo dài đằng đẵng suốt hơn hai thập kỷ.',
      'Trên cây cầu sắt dài 178m với 7 nhịp vòm, từng diễn ra những cuộc "đấu trí" độc đáo như cuộc chiến sơn lại màu cầu (nửa xanh – nửa vàng), cuộc đua chiều cao cột cờ giữa hai bờ và dàn loa truyền thanh công suất lớn vang vọng ngày đêm trên đôi bờ Bến Hải.',
    ],
    historicalReflection:
      'Cây cầu hai màu nhắc nhớ nỗi đau chia lìa của biết bao gia đình hai đầu sông Bến Hải và giá trị thiêng liêng của hai chữ sum họp.',
    highlights: [
      {
        title: 'Cầu Hiền Lương phục dựng với hai nửa màu xanh – vàng',
        detail:
          'Bước đi qua chính giữa nhịp cầu từng đánh dấu vạch phân chia vĩ tuyến 17 năm xưa.',
      },
      {
        title: 'Kỳ đài Hiền Lương & Cụm tượng đài Khát vọng Thống nhất',
        detail:
          'Ngọn cờ Tổ quốc tung bay trên kỳ đài cao 38,5m ở bờ Bắc cùng tượng đài người mẹ miền Nam hướng về bờ Bắc ở bờ Nam.',
      },
      {
        title: 'Nhà bảo tàng Vĩ tuyến 17 & Dàn loa phóng thanh lịch sử',
        detail:
          'Trưng bày hệ thống loa 500W, lá cờ lịch sử và tư liệu về cuộc sống của nhân dân đôi bờ sông Bến Hải.',
      },
    ],
    practicalInfo: {
      address: 'Quốc lộ 1A, xã Hiền Thành (huyện Vĩnh Linh) & xã Trung Hải (huyện Gio Linh), tỉnh Quảng Trị',
      openingHours: '07:00 – 17:30 hằng ngày',
      ticketPrice: '50.000 VNĐ / người lớn · Học sinh, sinh viên 20.000 VNĐ',
      idealDuration: '1 – 1,5 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục gọn gàng, lịch sự; nên mang nón hoặc ô vào buổi trưa vì cầu và kỳ đài nằm ngoài trời nắng gió.',
      photography: 'Chụp ảnh tự do; giữ sự tôn nghiêm bên khu vực Kỳ đài và Cụm tượng đài Khát vọng Thống nhất.',
      guideService: 'Có thuyết minh viên tại Nhà bảo tàng Vĩ tuyến 17 ngay chân cầu bờ Bắc.',
      specialNote: 'Nên kết hợp tham quan cùng Địa đạo Vịnh Mốc (cách khoảng 10 km) trong cùng buổi sáng hoặc chiều.',
    },
  },
  {
    id: 'quang-tri',
    name: 'Di tích Quốc gia đặc biệt Thành cổ Quảng Trị',
    location: 'Thị xã Quảng Trị, tỉnh Quảng Trị',
    country: 'Việt Nam',
    vietnamZone: 'central',
    vietnamZoneLabel: 'Miền Trung',
    era: 'reunification-war',
    coordinates: { lat: 16.7536, lng: 107.1886 },
    category: 'war',
    categoryLabel: 'Di tích Chiến tranh',
    period: '1824 & Mùa hè 1972',
    imageUrl: '/src/assets/images/hd_quang_tri_1797341810178.jpg',
    imageCaption: 'Cổng thành gạch cổ rêu phong và những lá cờ đỏ tại Di tích Quốc gia đặc biệt Thành cổ Quảng Trị.',
    summary:
      'Tòa thành cổ triều Nguyễn trở thành điểm tựa sinh tử trong 81 ngày đêm mùa hè đỏ lửa năm 1972, nơi từng ngọn cỏ đều thấm đẫm ký ức về sự hy sinh vì thống nhất.',
    historicalStory: [
      'Xây dựng ban đầu bằng đất năm 1809 và hoàn thiện bằng gạch nung năm 1824 dưới triều vua Minh Mạng, Thành cổ Quảng Trị từng là trung tâm quân sự, hành chính của tỉnh Quảng Trị suốt hơn một thế kỷ.',
      'Từ ngày 28/6 đến 16/9/1972, tòa thành chu vi chỉ hơn 2 km đã hứng chịu lượng bom đạn tương đương sức công phá của nhiều quả bom nguyên tử. Hàng nghìn chiến sĩ tuổi đôi mươi đã vượt sông Thạch Hãn để giữ từng mét tường thành, để lại những bức thư tay bất tử trước giờ xung trận.',
    ],
    historicalReflection:
      'Sự bình yên của thảm cỏ xanh hôm nay được đánh đổi bằng tuổi xuân của biết bao thế hệ đã hóa thân vào lòng đất mẹ.',
    highlights: [
      {
        title: 'Đài Tưởng niệm Trung tâm (Ngôi mộ chung)',
        detail:
          'Thiết kế mang hình dáng nấm mồ tập thể với ngọn đèn thiên mệnh và cây đèn sáp, biểu trưng cho sự tri ân thiêng liêng.',
      },
      {
        title: 'Bảo tàng Thành cổ Quảng Trị',
        detail:
          'Lưu giữ lá thư xúc động của liệt sĩ Lê Văn Huỳnh viết cho mẹ và vợ trước ngày vượt sông Thạch Hãn cùng nhiều kỷ vật chiến trường.',
      },
      {
        title: 'Bến thả hoa sông Thạch Hãn',
        detail:
          'Cách Thành cổ vài trăm mét, nơi du khách thường thả hoa đăng tưởng nhớ các chiến sĩ đã nằm lại dưới lòng sông.',
      },
    ],
    practicalInfo: {
      address: 'Đường Lý Thái Tổ, phường 2, thị xã Quảng Trị, tỉnh Quảng Trị',
      openingHours: '07:00 – 17:30 hằng ngày (khuôn viên ngoài trời mở đến tối)',
      ticketPrice: 'Miễn phí vé vào cổng (du khách có thể đăng ký lễ dâng hương tại ban quản lý)',
      idealDuration: '1,5 – 2 tiếng',
    },
    guidelines: {
      dressCode: 'Ăn mặc trang nghiêm, lịch sự; tuyệt đối không mặc trang phục phản cảm khi vào khu vực dâng hương.',
      photography: 'Không chụp ảnh tạo dáng vui đùa trên thảm cỏ Thành cổ vì nơi đây được xem là một nghĩa trang không bia mộ.',
      guideService: 'Khuyến khích đăng ký hướng dẫn viên của Ban Quản lý Di tích để lắng nghe trọn vẹn câu chuyện 81 ngày đêm.',
      specialNote: 'Nhiều du khách mang theo hoa cúc trắng và hương trầm để kính viếng tại Đài Tưởng niệm trung tâm.',
    },
  },
  {
    id: 'san-bay-ta-con',
    name: 'Sân bay Tà Cơn – Khe Sanh',
    location: 'Huyện Hướng Hóa, tỉnh Quảng Trị',
    country: 'Việt Nam',
    vietnamZone: 'central',
    vietnamZoneLabel: 'Miền Trung',
    era: 'reunification-war',
    coordinates: { lat: 16.6542, lng: 106.7239 },
    category: 'war',
    categoryLabel: 'Di tích Chiến tranh',
    period: '1966 – 1968',
    imageUrl: '/assets/real/san_bay_ta_con.jpg',
    imageCaption: 'Khu trưng bày trực thăng UH-1 và CH-47 Chinook dưới bầu trời mây ẩm tại Di tích Sân bay Tà Cơn, Khe Sanh.',
    summary:
      'Mắt xích trọng yếu trong phòng tuyến Đường 9 – Khe Sanh năm 1968, nơi diễn ra chiến dịch vây hãm kéo dài 170 ngày đêm khốc liệt giữa núi rừng miền Tây Quảng Trị.',
    historicalStory: [
      'Từ năm 1966, quân đội Mỹ xây dựng Sân bay Tà Cơn tại thung lũng Khe Sanh làm căn cứ không quân và hậu cần chủ chốt nhằm án ngữ tuyến hành lang chiến lược Đường 9 – Nam Lào.',
      'Trong Xuân – Hè 1968, Mặt trận Đường 9 – Khe Sanh trở thành tâm điểm của truyền thông quốc tế với những trận đánh giữ từng cao điểm và 170 ngày đêm vây ép liên tục cho tới ngày giải phóng 9/7/1968. Khu di tích hiện bảo tồn đường băng lát ghi sắt, lô cốt, hầm chỉ huy và nhiều khí tài quân sự cỡ lớn.',
    ],
    historicalReflection:
      'Giữa thung lũng sương mù Đường 9, những cỗ máy chiến tranh nằm lặng im nhắc nhở về cái giá đắt của xung đột và giá trị của bầu trời hòa bình.',
    highlights: [
      {
        title: 'Khu trưng bày ngoài trời máy bay vận tải C-119 & trực thăng UH-1',
        detail:
          'Những hiện vật hàng không, xe tăng và pháo binh còn nguyên dấu vết đạn pháo trên nền đường băng đất đỏ bazan.',
      },
      {
        title: 'Hệ thống hầm hào chỉ huy & Đường băng lát tấm ghi thép',
        detail:
          'Dấu tích cấu trúc công sự phòng thủ của căn cứ Khe Sanh giữa vòng vây núi rừng Trường Sơn.',
      },
      {
        title: 'Nhà trưng bày Chiến thắng Đường 9 – Khe Sanh',
        detail:
          'Lưu giữ bản đồ tác chiến, hình ảnh phóng viên chiến trường quốc tế và kỷ vật của bộ đội giải phóng.',
      },
    ],
    practicalInfo: {
      address: 'Xã Tân Hợp, huyện Hướng Hóa, tỉnh Quảng Trị (cách trung tâm thị trấn Khe Sanh khoảng 3 km)',
      openingHours: '07:00 – 17:00 hằng ngày',
      ticketPrice: '40.000 VNĐ / người lớn · 15.000 VNĐ / trẻ em, học sinh',
      idealDuration: '1 – 1,5 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục gọn gàng, đi giày kín mũi vì khu vực sân bay rộng và có nền đất đỏ bazan dễ bám bụi.',
      photography: 'Chụp ảnh tự do tại khu trưng bày ngoài trời; không trèo lên thân máy bay, xe tăng hoặc hiện vật sắt thép đã cũ.',
      guideService: 'Có thuyết minh viên của Bảo tàng di tích tại nhà đón tiếp gần cổng chính.',
      specialNote: 'Có thể kết hợp tuyến tham quan Đường 9 với Nhà tù Lao Bảo cách đó khoảng 20 km về phía biên giới.',
    },
  },
  {
    id: 'nha-tu-lao-bao',
    name: 'Di tích Nhà tù Lao Bảo',
    location: 'Thị trấn Lao Bảo, tỉnh Quảng Trị',
    country: 'Việt Nam',
    vietnamZone: 'central',
    vietnamZoneLabel: 'Miền Trung',
    era: 'foundation-colonial',
    coordinates: { lat: 16.6186, lng: 106.5906 },
    category: 'prison',
    categoryLabel: 'Di tích Nhà tù & Giam giữ',
    period: '1908 – 1945',
    imageUrl: '/assets/real/nha_tu_lao_bao.jpg',
    imageCaption: 'Cụm tượng đài phù điêu đá đỏ và không gian dâng hương tưởng niệm trong khuôn viên Di tích Nhà tù Lao Bảo, Quảng Trị.',
    summary:
      'Một trong năm nhà tù lớn nhất Đông Dương thời Pháp thuộc dựng năm 1908 nơi vùng biên ải gió Lào khắc nghiệt, giam cầm nhiều thế hệ chiến sĩ yêu nước Trung Kỳ.',
    historicalStory: [
      'Nằm sát bờ sông Sê Pôn nơi biên giới Việt – Lào, Nhà tù Lao Bảo được thực dân Pháp xây dựng năm 1908 nhằm đày ải tù nhân chính trị từ các phong trào Văn Thân, Cần Vương đến Xô Viết Nghệ Tĩnh ra khỏi khu vực đông dân cư.',
      'Với khí hậu gió Lào khô nóng cực đoan xen lẫn mưa rừng giá rét và sự hà khắc của chế độ biệt giam hầm tối, nơi đây từng cướp đi sinh mạng của nhiều người yêu nước. Dù vậy, các chiến sĩ như Nguyễn Chí Thanh, Tố Hữu, Trần Hữu Dực vẫn kiên cường giữ vững tinh thần, biến chốn lao tù thành nơi ươm mầm ý chí giải phóng.',
    ],
    historicalReflection:
      'Nơi biên ải xa xôi gió cát, từng song sắt rỉ sét là chứng nhân cho khí tiết không thể khuất phục của người tù yêu nước.',
    highlights: [
      {
        title: 'Khu xà lim biệt giam & Dãy lao A – B bằng đá',
        detail:
          'Kiến trúc tường đá dày cổ kính với những ô cửa sắt nhỏ hẹp lưu giữ dấu tích giam cầm khắc nghiệt từ đầu thế kỷ XX.',
      },
      {
        title: 'Khu mộ các chiến sĩ hy sinh & Đài Tưởng niệm',
        detail:
          'Không gian yên tĩnh dưới bóng cây xanh dành tưởng niệm những người tù chính trị đã ngã xuống nơi miền biên viễn.',
      },
      {
        title: 'Nhà truyền thống & Tư liệu các phong trào yêu nước',
        detail:
          'Trưng bày bản đồ phân khu nhà đày, cùm sắt và thơ văn của những nhà cách mạng từng bị giam giữ tại Lao Bảo.',
      },
    ],
    practicalInfo: {
      address: 'Khóm Duy Tân, thị trấn Lao Bảo, huyện Hướng Hóa, tỉnh Quảng Trị',
      openingHours: '07:30 – 17:00 hằng ngày',
      ticketPrice: 'Miễn phí vé vào cổng',
      idealDuration: '1 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục lịch sự, kín đáo; mang giày thoải mái vì nền đá trong khuôn viên di tích có nhiều đoạn gồ ghề.',
      photography: 'Chụp ảnh giữ sự trang trọng; không viết vẽ lên các bức tường đá nguyên bản hơn trăm năm tuổi.',
      guideService: 'Có cán bộ quản lý di tích hỗ trợ giới thiệu lịch sử các phân khu giam giữ.',
      specialNote: 'Khí hậu Lao Bảo khá nắng nóng vào mùa hè, nên tham quan vào buổi sáng sớm hoặc chiều dịu.',
    },
  },
  {
    id: 'ha-my',
    name: 'Khu chứng tích thảm sát Hà My',
    location: 'Thị xã Điện Bàn, Quảng Nam (giáp Đà Nẵng)',
    country: 'Việt Nam',
    vietnamZone: 'central',
    vietnamZoneLabel: 'Miền Trung',
    era: 'reunification-war',
    coordinates: { lat: 15.9219, lng: 108.3086 },
    category: 'disaster',
    categoryLabel: 'Vùng Đất Thảm họa',
    period: '25/02/1968 – Nay',
    imageUrl: '/assets/real/ha_my_bqn_hq8.jpg',
    imageCaption: 'Nghi lễ tưởng niệm truyền thống trước tấm bia đá khắc tên 135 nạn nhân tại Khu chứng tích Hà My, Quảng Nam.',
    summary:
      'Không gian tưởng niệm 135 thường dân vô tội—phần lớn là phụ nữ, người già và trẻ nhỏ—thiệt mạng trong biến cố đau thương sáng ngày 25/2/1968 tại làng chài ven biển Hà My.',
    historicalStory: [
      'Sáng ngày 25 tháng 2 năm 1968 (nhằm ngày 24 tháng Giêng năm Mậu Thân), tại xóm Hà My (xã Điện Dương, Điện Bàn, Quảng Nam), một đơn vị quân đội nước ngoài tham chiến đã gây ra vụ thảm sát khiến 135 người dân tay không tấc sắt ngã xuống.',
      'Hơn ba thập kỷ sau, với nguồn đóng góp vì hòa bình của các cựu binh mong muốn sám hối và thân nhân nạn nhân, Đài tưởng niệm hình đóa sen trắng bằng đá cẩm thạch được xây dựng năm 2000. Dù từng có tranh luận quanh dòng văn bia phía sau, tấm bia chính khắc tên 135 nạn nhân vẫn đứng đó như một chứng tích lương tri và lòng bao dung của người dân Quảng Nam.',
    ],
    historicalReflection:
      'Giữa tiếng sóng biển rì rào ngoài hàng phi lao, đóa sen trắng Hà My hướng con người về lòng trắc ẩn, sự thật lịch sử và khát vọng hòa giải.',
    highlights: [
      {
        title: 'Đài Tưởng niệm Đóa Sen Trắng & Bia khắc 135 tên tuổi',
        detail:
          'Bia đá trang nghiêm khắc đầy đủ danh tính, tuổi tác của 135 thường dân làng Hà My đã mất trong buổi sáng tháng Giêng năm 1968.',
      },
      {
        title: 'Không gian Rừng Dương ven biển yên tĩnh',
        detail:
          'Sân gạch đỏ rợp bóng phi lao xanh mát, thường xuyên được người dân địa phương giữ gìn sạch sẽ và hương khói.',
      },
      {
        title: 'Lễ tưởng niệm thường niên ngày 24 tháng Giêng Âm lịch',
        detail:
          'Dịp thân nhân, người dân Điện Dương và bạn bè quốc tế cùng thắp hương cầu siêu và nhắc nhớ bài học bảo vệ thường dân trong chiến tranh.',
      },
    ],
    practicalInfo: {
      address: 'Khối phố Hà My Đông A, phường Điện Dương, thị xã Điện Bàn, tỉnh Quảng Nam (ven đường biển Đà Nẵng – Hội An)',
      openingHours: 'Mở cửa tự do cả ngày (nên viếng thăm 07:00 – 17:30)',
      ticketPrice: 'Miễn phí vào viếng',
      idealDuration: '30 – 45 phút',
    },
    guidelines: {
      dressCode: 'Ăn mặc kín đáo, nhã nhặn khi bước vào khu đài tưởng niệm.',
      photography: 'Giữ thái độ tôn kính tuyệt đối khi chụp ảnh bên bia danh sách 135 nạn nhân; không đùa giỡn trong khuôn viên.',
      guideService: 'Có thể tìm đọc câu chuyện lịch sử Hà My trước khi đến vì di tích mang tính chất tưởng niệm mở, ít nhân viên trực thường xuyên.',
      specialNote: 'Giữ yên lặng, tắt tiếng ồn khi người dân địa phương đang làm lễ thắp hương tưởng nhớ người thân.',
    },
  },
  {
    id: 'son-my',
    name: 'Khu chứng tích Sơn Mỹ (Mỹ Lai)',
    location: 'Xã Tịnh Khê, TP. Quảng Ngãi',
    country: 'Việt Nam',
    vietnamZone: 'central',
    vietnamZoneLabel: 'Miền Trung',
    era: 'reunification-war',
    coordinates: { lat: 15.1778, lng: 108.8825 },
    category: 'disaster',
    categoryLabel: 'Vùng Đất Thảm họa',
    period: '16/03/1968 – Nay',
    imageUrl: '/assets/aistudio/ch_ng_t_ch_s_n_m__573effab.jpg',
    imageCaption: 'Tượng đài tưởng niệm lịch sử ngoài trời tại Quảng Ngãi.',
    summary:
      'Không gian lưu giữ ký ức đau thương về vụ thảm sát 504 thường dân vô tội ngày 16/3/1968, nay trở thành địa chỉ giáo dục về lương tri nhân loại, sự tha thứ và khát vọng hòa bình.',
    historicalStory: [
      'Sáng ngày 16 tháng 3 năm 1968, 504 người dân vô tội tại thôn Tư Cung, xã Tịnh Khê (nay thuộc khu chứng tích Sơn Mỹ)—phần lớn là người già, phụ nữ và trẻ em—đã thiệt mạng trong cuộc càn quét của một đơn vị quân đội Mỹ.',
      'Chính những bức ảnh tư liệu do phóng viên chiến trường Ronald Haeberle công bố cùng sự dũng cảm can thiệp của phi công Hugh Thompson Jr. đã phơi bày sự thật ra trước công luận thế giới, thổi bùng phong trào phản chiến toàn cầu. Ngày nay, khu chứng tích giữ nguyên nền nhà cháy, mương thủy lợi xưa và xây dựng Công viên Hòa bình Sơn Mỹ.',
    ],
    historicalReflection:
      'Nhìn thẳng vào nỗi đau quá khứ để nuôi dưỡng lòng vị tha và quyết tâm bảo vệ phẩm giá của từng sinh mạng con người.',
    highlights: [
      {
        title: 'Tượng đài Sơn Mỹ & Con đường ký ức in dấu chân',
        detail:
          'Bức tượng khắc họa người mẹ che chở con giữa khói lửa cùng lối đi bảo tồn dấu tích nền nhà, hầm tránh đạn và rặng dừa xưa.',
      },
      {
        title: 'Nhà trưng bày Chứng tích Sơn Mỹ',
        detail:
          'Lưu giữ 504 tên tuổi nạn nhân khắc trên bia đá đen bóng cùng hàng trăm tư liệu, bức ảnh lịch sử và lá thư của các cựu binh quay lại tạ lỗi.',
      },
      {
        title: 'Vườn Hòa bình (My Lai Peace Park)',
        detail:
          'Không gian xanh trồng tre và hoa sen ngay bên khu di tích, nơi diễn ra lễ tưởng niệm hòa bình vào ngày 16/3 hằng năm.',
      },
    ],
    practicalInfo: {
      address: 'Thôn Tư Cung, xã Tịnh Khê, thành phố Quảng Ngãi, tỉnh Quảng Ngãi (cách trung tâm 13 km)',
      openingHours: '07:00 – 17:00 hằng ngày',
      ticketPrice: '20.000 VNĐ / người lớn · Miễn phí cho trẻ em và đối tượng chính sách',
      idealDuration: '1,5 – 2 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục giản dị, nghiêm trang, tránh màu sắc quá sặc sỡ hay hở hang.',
      photography: 'Không chụp ảnh cợt nhả trước bia khắc tên 504 nạn nhân; giữ sự tôn kính tuyệt đối trong phòng trưng bày ảnh tư liệu.',
      guideService: 'Có thuyết minh viên song ngữ Việt – Anh tại khu chứng tích giúp giải thích rõ bối cảnh tư liệu.',
      specialNote: 'Một số ảnh tư liệu tại phòng trưng bày mô tả cảnh thảm sát chân thực, nên chuẩn bị tâm lý khi đi cùng trẻ nhỏ.',
    },
  },
  {
    id: 'binh-an',
    name: 'Khu chứng tích thảm sát Bình An',
    location: 'Huyện Tây Sơn, tỉnh Bình Định',
    country: 'Việt Nam',
    vietnamZone: 'central',
    vietnamZoneLabel: 'Miền Trung',
    era: 'reunification-war',
    coordinates: { lat: 13.9467, lng: 108.9389 },
    category: 'disaster',
    categoryLabel: 'Vùng Đất Thảm họa',
    period: 'Tháng 2/1966 – Nay',
    imageUrl: '/assets/real/binh_an.jpg',
    imageCaption: 'Nhà bia tưởng niệm hai tầng mái cong tại Khu chứng tích Bình An – Gò Dài trong ngày giỗ chung của nhân dân Tây Sơn, Bình Định.',
    summary:
      'Địa danh lưu giữ nỗi đau lịch sử đầu năm 1966 khi hơn 1.000 thường dân vô tội tại xã Bình An (nổi bật là vụ thảm sát 380 người ở Gò Dài) thiệt mạng trong chiến tranh.',
    historicalStory: [
      'Từ cuối tháng 1 đến hết tháng 2 năm 1966, trong chiến dịch càn quét vào vùng đất Tây Sơn (Bình Định), các cuộc thảm sát hàng loạt đã xảy ra tại nhiều thôn thuộc xã Bình An (nay là xã Tây Vinh), khiến tổng cộng 1.004 người dân thường—chủ yếu là phụ nữ, người cao tuổi và trẻ em—bị sát hại.',
      'Đau thương nhất là sự kiện ngày 26/2/1966 tại Gò Dài với 380 người dân mất mạng trong một buổi sáng. Ngày nay, Khu chứng tích Bình An – Gò Dài được xếp hạng Di tích lịch sử Quốc gia, xây dựng nhà bia ghi danh trang nghiêm giữa làng quê yên bình để hậu thế tưởng nhớ và trân trọng cuộc sống thanh bình.',
    ],
    historicalReflection:
      'Dưới bóng tre làng Bình Định bình yên hôm nay, tấm bia đá đen nhắc nhở nhân loại không bao giờ để bi kịch tương tự lặp lại.',
    highlights: [
      {
        title: 'Đài Tưởng niệm Gò Dài & Nhà bia ghi danh nạn nhân',
        detail:
          'Công trình kiến trúc truyền thống hai tầng mái cong bảo vệ tấm bia khắc danh tính hàng trăm thường dân xã Bình An xưa.',
      },
      {
        title: 'Phù điêu tái hiện ký ức & Khát vọng hòa bình',
        detail:
          'Bức phù điêu đá khắc họa sự che chở đùm bọc của tình người quê hương Tây Sơn qua những năm tháng khốc liệt.',
      },
      {
        title: 'Khuôn viên cây xanh tưởng niệm tại xã Tây Vinh',
        detail:
          'Điểm dừng chân lắng đọng để viếng hương tưởng niệm vào dịp tháng Hai hằng năm.',
      },
    ],
    practicalInfo: {
      address: 'Khu vực Gò Dài, xã Tây Vinh, huyện Tây Sơn, tỉnh Bình Định (cách TP. Quy Nhơn khoảng 35 km)',
      openingHours: '07:00 – 17:00 hằng ngày',
      ticketPrice: 'Miễn phí vé vào viếng',
      idealDuration: '45 phút – 1 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục gọn gàng, kín đáo, màu sắc trang nhã khi vào nhà bia tưởng niệm.',
      photography: 'Hạn chế chụp ảnh thiếu nghiêm túc trước tấm bia khắc tên nạn nhân và di ảnh thờ tự.',
      guideService: 'Có thể liên hệ UBND xã Tây Vinh hoặc Bảo tàng tỉnh Bình Định nếu đi theo đoàn nghiên cứu.',
      specialNote: 'Di tích mang đậm tính chất tri ân và tưởng niệm cộng đồng, cần giữ gìn vệ sinh và sự yên tĩnh tuyệt đối.',
    },
  },
  {
    id: 'nha-day-kon-tum',
    name: 'Nhà đày Kon Tum',
    location: 'TP. Kon Tum, tỉnh Kon Tum',
    country: 'Việt Nam',
    vietnamZone: 'central',
    vietnamZoneLabel: 'Miền Trung',
    era: 'foundation-colonial',
    coordinates: { lat: 14.3489, lng: 107.9894 },
    category: 'prison',
    categoryLabel: 'Di tích Nhà tù & Giam giữ',
    period: '1930 – 1945',
    imageUrl: '/assets/real/nha_day_kon_tum.jpg',
    imageCaption: 'Cổng chính Khu di tích Ngục Kon Tum với mái ngói đỏ và hàng cờ dẫn vào khu trưng bày bên sông Đăk Bla.',
    summary:
      'Trại giam thực dân xây dựng năm 1930 bên bờ sông Đăk Bla để đày ải các chiến sĩ Xô Viết Nghệ Tĩnh đi làm phu đường 14, ghi dấu cuộc đấu tranh Lưu huyết bi tráng năm 1931.',
    historicalStory: [
      'Sau cao trào Xô Viết Nghệ Tĩnh 1930–1931, thực dân Pháp lập Nhà đày Kon Tum nhằm đày hàng trăm tù chính trị lên vùng đất rừng sâu nước độc để mở tuyến đường 14 nối Tây Nguyên với miền Trung.',
      'Trước chế độ lao dịch kiệt sức và dịch bệnh sốt rét khiến hàng trăm tù nhân thiệt mạng, đêm 12 tháng 12 năm 1931 đã nổ ra cuộc đấu tranh tuyệt thực và phản kháng kiên quyết (thường gọi là Cuộc đấu tranh Lưu huyết) khiến thực dân phải nhượng bộ chấm dứt việc ép tù nhân làm lao dịch đường 14.',
    ],
    historicalReflection:
      'Bên dòng Đăk Bla chảy ngược giữa đại ngàn Tây Nguyên, máu của những người đi trước đã viết nên trang sử bất khuất về nhân phẩm con người.',
    highlights: [
      {
        title: 'Khu trưng bày phòng giam & Hiện vật tù chính trị',
        detail:
          'Phục dựng các dãy phòng giam tường vàng mái ngói, xiềng chân và tư liệu về cuộc đấu tranh Lưu huyết 12/12/1931.',
      },
      {
        title: 'Cụm mộ tập thể liệt sĩ bên bờ sông Đăk Bla',
        detail:
          'Nơi yên nghỉ của các chiến sĩ Xô Viết Nghệ Tĩnh đã ngã xuống trong những năm tháng lao dịch tại Kon Tum.',
      },
      {
        title: 'Tượng đài Bất khuất & Không gian cây thông cổ thụ',
        detail:
          'Khung cảnh yên bình bên dòng sông Đăk Bla giúp du khách lắng lại sau khi tìm hiểu lịch sử nhà đày.',
      },
    ],
    practicalInfo: {
      address: 'Đường Trương Quang Trọng, phường Quyết Thắng, thành phố Kon Tum, tỉnh Kon Tum',
      openingHours: '07:30 – 11:30 và 13:30 – 17:00 hằng ngày',
      ticketPrice: '20.000 VNĐ / người lớn · Học sinh, sinh viên 10.000 VNĐ',
      idealDuration: '1 – 1,5 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục lịch sự, kín đáo; phù hợp tham quan di tích lịch sử quốc gia.',
      photography: 'Được chụp ảnh không dùng đèn flash tại phòng trưng bày; giữ trật tự khi thắp hương tại khu mộ tập thể.',
      guideService: 'Có thuyết minh viên của Bảo tàng – Di tích tỉnh Kon Tum phục vụ tại khu nhà đón tiếp.',
      specialNote: 'Dành thời gian tìm hiểu câu chuyện cảm động về sự đùm bọc của đồng bào Ba Na dành cho các tù nhân chính trị năm xưa.',
    },
  },
  {
    id: 'buon-ma-thuot',
    name: 'Di tích Quốc gia đặc biệt Nhà đày Buôn Ma Thuột',
    location: 'TP. Buôn Ma Thuột, tỉnh Đắk Lắk',
    country: 'Việt Nam',
    vietnamZone: 'central',
    vietnamZoneLabel: 'Miền Trung',
    era: 'foundation-colonial',
    coordinates: { lat: 12.6756, lng: 108.0372 },
    category: 'prison',
    categoryLabel: 'Di tích Nhà tù & Giam giữ',
    period: '1930 – 1975',
    imageUrl: '/src/assets/images/hd_buon_ma_thuot_1797341807759.jpg',
    imageCaption: 'Cổng vòm tường vàng mái ngói cổ tại Di tích Quốc gia đặc biệt Nhà đày Buôn Ma Thuột.',
    summary:
      'Trại giam kiên cố bậc nhất Tây Nguyên do thực dân Pháp dựng nên năm 1930 để đày ải các chiến sĩ Xô Viết Nghệ Tĩnh và tù nhân chính trị, nơi đào tạo nên nhiều cán bộ cốt cán cho đất nước.',
    historicalStory: [
      'Giữa vùng cao nguyên Đắk Lắk hẻo lánh thuở ấy đầy rẫy sốt rét và thú dữ, thực dân Pháp xây dựng Nhà đày Buôn Ma Thuột với bốn bức tường đá dày cùng bốn chòi canh cao nhằm cách ly hoàn toàn các nhà cách mạng Trung Kỳ sau phong trào Xô Viết Nghệ Tĩnh 1930–1931.',
      'Bất chấp đòn roi và khổ sai mở đường 14, các tù nhân chính trị như Hồ Tùng Mậu, Phan Đăng Lưu, Nguyễn Chí Thanh, Tố Hữu đã biến nhà đày thành "trường đại học đỏ" giữa đại ngàn, kết nạp đảng viên ngay trong xà lim và cảm hóa cả binh lính người Ê-đê bảo vệ tù nhân.',
    ],
    historicalReflection:
      'Trên nền đất đỏ bazan khắc nghiệt, tình người và lý tưởng tự do đã chạm tới cả trái tim những người lính gác.',
    highlights: [
      {
        title: 'Dãy phòng lao xá tập thể & Xà lim biệt giam',
        detail:
          'Kiến trúc trại giam tường dày, cửa sắt nguyên bản cùng mô hình tái hiện đời sống sinh hoạt và học tập bí mật của tù nhân.',
      },
      {
        title: 'Bức tường đá bao quanh & 4 chòi canh góc',
        detail:
          'Hệ thống tường thành đá ong phủ rêu xanh đặc trưng, còn giữ lại nhiều dấu vết lịch sử qua hai thời kỳ kháng chiến.',
      },
      {
        title: 'Nhà trưng bày tư liệu & Tượng đài bất khuất',
        detail:
          'Lưu giữ bản thảo thơ Tố Hữu sáng tác tại nhà đày cùng câu chuyện cảm động về sự gắn bó giữa tù chính trị và đồng bào Tây Nguyên.',
      },
    ],
    practicalInfo: {
      address: 'Số 18 đường Tán Thuật, phường Tự An, thành phố Buôn Ma Thuột, tỉnh Đắk Lắk',
      openingHours: '07:30 – 11:30 và 13:30 – 17:00 hằng ngày',
      ticketPrice: '20.000 VNĐ / người lớn · Học sinh, sinh viên 10.000 VNĐ',
      idealDuration: '1 – 1,5 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục gọn gàng, lịch sự; phù hợp tham quan di tích lịch sử văn hóa.',
      photography: 'Được phép chụp ảnh không dùng đèn flash tại các phòng trưng bày; không trèo lên chòi canh hay tường đá cổ.',
      guideService: 'Có thuyết minh viên tại Ban Quản lý Di tích hỗ trợ đặt trước cho đoàn tham quan.',
      specialNote: 'Dành thời gian đọc các tư liệu thơ ca và báo chí bí mật từng được viết trong xà lim tại phòng trưng bày trung tâm.',
    },
  },
  {
    id: 'cu-chi',
    name: 'Khu di tích Địa đạo Củ Chi',
    location: 'Huyện Củ Chi, TP. Hồ Chí Minh',
    country: 'Việt Nam',
    vietnamZone: 'south',
    vietnamZoneLabel: 'Miền Nam',
    era: 'reunification-war',
    coordinates: { lat: 11.1422, lng: 106.4622 },
    category: 'war',
    categoryLabel: 'Di tích Chiến tranh',
    period: '1948 – 1975',
    imageUrl: '/src/assets/images/hd_cu_chi_1797341807817.jpg',
    imageCaption: 'Không gian hầm hội họp đào sâu trong lòng đất đá ong tại Khu di tích Địa đạo Củ Chi.',
    summary:
      'Mạng lưới đường hầm ngầm dài hơn 250 km đào hoàn toàn bằng tay trong lòng đất sét pha đá ong, biểu tượng cho trí tuệ và sức chịu đựng phi thường của quân dân miền Nam.',
    historicalStory: [
      'Khởi nguồn từ những đoạn hầm bí mật đơn sơ trong thời kỳ kháng chiến chống Pháp (1948), hệ thống địa đạo Củ Chi được mở rộng mạnh mẽ trong thập niên 1960 thành một "thành phố ngầm" ba tầng sâu từ 3 đến 12 mét dưới mặt đất.',
      'Bên trong lòng đất, quân và dân Củ Chi đã tổ chức đầy đủ phòng họp, bệnh xá, bếp Hoàng Cầm giấu khói, xưởng chế tạo vũ khí thô sơ và đường hào chiến đấu liên thông giữa các ấp, bền bỉ bám trụ giữa vùng đất chịu dày đặc bom đạn.',
    ],
    historicalReflection:
      'Mỗi tấc hầm đào bằng cuốc xẻng thô sơ là minh chứng cho sức sống mãnh liệt của con người trước thử thách khắc nghiệt nhất.',
    highlights: [
      {
        title: 'Khu Bến Dược & Đền Tưởng niệm Liệt sĩ',
        detail:
          'Công trình tưởng niệm uy nghiêm bên bờ sông Sài Gòn, khắc tên hơn 45.000 anh hùng liệt sĩ đã hy sinh trên vùng đất Sài Gòn – Chợ Lớn – Gia Định.',
      },
      {
        title: 'Trải nghiệm chui đoạn hầm nguyên bản',
        detail:
          'Du khách có thể trực tiếp di chuyển qua các đoạn địa đạo dài 20m – 100m đã được gia cố thông gió và chiếu sáng an toàn.',
      },
      {
        title: 'Bếp Hoàng Cầm & Khoai mì chấm muối vừng',
        detail:
          'Khám phá kỹ thuật tản khói dưới lòng đất tài tình và thưởng thức món ăn dân dã từng nuôi sống bộ đội năm xưa.',
      },
    ],
    practicalInfo: {
      address: 'Đường tỉnh lộ 15, ấp Phú Hiệp, xã Phú Mỹ Hưng, huyện Củ Chi, TP. Hồ Chí Minh',
      openingHours: '07:00 – 17:00 hằng ngày',
      ticketPrice: '70.000 VNĐ (khách Việt Nam) · 125.000 VNĐ (khách quốc tế) cho khu Bến Dược / Bến Đình',
      idealDuration: '3 – 4 tiếng (bao gồm thời gian di chuyển từ trung tâm TP.HCM)',
    },
    guidelines: {
      dressCode: 'Ưu tiên trang phục tối màu, thoải mái, giày thể thao bám tốt vì đường rừng và hầm đất ẩm.',
      photography: 'Chụp ảnh tự do tại khu rừng và mô hình tái hiện; lưu ý bảo quản máy ảnh khi chui hầm hẹp.',
      guideService: 'Có hướng dẫn viên tại chỗ thuyết minh theo đoàn và phim tư liệu chiếu mở đầu tại hội trường.',
      specialNote: 'Người mắc chứng sợ không gian hẹp, tim mạch hoặc hen suyễn nên cân nhắc chỉ tham quan khu hầm mở rộng.',
    },
  },
  {
    id: 'war-remnants',
    name: 'Bảo tàng Chứng tích Chiến tranh',
    location: 'Quận 3, TP. Hồ Chí Minh',
    country: 'Việt Nam',
    vietnamZone: 'south',
    vietnamZoneLabel: 'Miền Nam',
    era: 'peace-remembrance',
    coordinates: { lat: 10.7795, lng: 106.6921 },
    category: 'memorial',
    categoryLabel: 'Không gian Tưởng niệm',
    period: 'Thành lập 1975 – Nay',
    imageUrl: '/src/assets/images/hd_war_remnants_1797341806055.jpg',
    imageCaption: 'Tòa nhà chính Bảo tàng Chứng tích Chiến tranh tại Quận 3, TP. Hồ Chí Minh.',
    summary:
      'Bảo tàng vì hòa bình nổi tiếng bậc nhất Đông Nam Á, lưu giữ hơn 20.000 tư liệu, hiện vật và bộ ảnh phóng sự phản ánh chân thực hậu quả chiến tranh đối với con người và thiên nhiên.',
    historicalStory: [
      'Ra đời chỉ ít tháng sau ngày đất nước thống nhất (ngày 4/9/1975), công trình mang tên Bảo tàng Chứng tích Chiến tranh từ năm 1995 và là thành viên chính thức của Hệ thống các Bảo tàng vì Hòa bình Thế giới.',
      'Qua các chuyên đề như "Sự thật lịch sử", "Hồi niệm" (tuyển tập ảnh của 134 phóng viên chiến trường tử nạn từ 11 quốc gia), "Hậu quả chất độc da cam" và mô hình Chuồng Cọp, bảo tàng mang đến góc nhìn đa chiều đầy nhân văn về giá trị của hòa bình và công lý.',
    ],
    historicalReflection:
      'Mỗi bức ảnh phóng sự ở đây không chỉ kể lại một cuộc chiến, mà còn cất lên tiếng nói chung của lương tri nhân loại.',
    highlights: [
      {
        title: 'Bộ sưu tập ảnh "Hồi niệm" (Requiem)',
        detail:
          'Phòng trưng bày đặc biệt quy tụ tác phẩm của hàng trăm phóng viên quốc tế và Việt Nam đã ngã xuống khi tác nghiệp tại chiến trường Đông Dương.',
      },
      {
        title: 'Chuyên đề Hậu quả Chất độc Da cam / Dioxin',
        detail:
          'Những câu chuyện cảm động về nghị lực vươn lên của các nạn nhân qua nhiều thế hệ và sự chung tay chữa lành vết thương chiến tranh.',
      },
      {
        title: 'Không gian trưng bày ngoài trời & Phòng "Bồ câu trắng"',
        detail:
          'Khu vực giáo dục hòa bình dành riêng cho thiếu nhi cùng bộ sưu tập hiện vật lịch sử tại sân bảo tàng.',
      },
    ],
    practicalInfo: {
      address: 'Số 28 Võ Văn Tần, phường Võ Thị Sáu, quận 3, TP. Hồ Chí Minh',
      openingHours: '07:30 – 17:30 hằng ngày (quầy vé đóng cửa lúc 17:00)',
      ticketPrice: '40.000 VNĐ / người lớn · 20.000 VNĐ / học sinh, sinh viên',
      idealDuration: '2 – 3 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục lịch sự, gọn gàng, phù hợp môi trường bảo tàng quốc gia.',
      photography: 'Được chụp ảnh không dùng đèn flash tại phần lớn phòng trưng bày; tuân thủ biển hạn chế quay phim tại khu vực nhạy cảm.',
      guideService: 'Có hệ thống Audio Guide đa ngôn ngữ (Việt, Anh, Pháp, Nhật, Hàn, Trung...) cho thuê ngay tại quầy lễ tân.',
      specialNote: 'Không mang đồ ăn, thức uống vào các tầng trưng bày; giữ trật tự khi di chuyển qua phòng "Hồi niệm" và khu vực chất độc da cam.',
    },
  },
  {
    id: 'con-dao',
    name: 'Hệ thống Di tích Nhà tù Côn Đảo',
    location: 'Huyện Côn Đảo, Bà Rịa - Vũng Tàu',
    country: 'Việt Nam',
    vietnamZone: 'south',
    vietnamZoneLabel: 'Miền Nam',
    era: 'foundation-colonial',
    coordinates: { lat: 8.6856, lng: 106.6075 },
    category: 'prison',
    categoryLabel: 'Di tích Nhà tù & Giam giữ',
    period: '1862 – 1975',
    imageUrl: '/src/assets/images/hd_con_dao_1797341809327.jpg',
    imageCaption: 'Cổng vào cổ kính rêu phong của Trại Phú Hải thuộc Hệ thống Di tích Nhà tù Côn Đảo.',
    summary:
      'Từng được mệnh danh là "địa ngục trần gian" suốt 113 năm tồn tại, quần thể nhà tù Côn Đảo ngày nay là không gian tưởng niệm thiêng liêng về lòng yêu nước và nhân cách.',
    historicalStory: [
      'Năm 1862, thực dân Pháp thiết lập nhà tù trên đảo Côn Sơn để biệt giam những người yêu nước Việt Nam. Qua hai thời kỳ Pháp thuộc và chế độ Việt Nam Cộng hòa, hàng loạt trại giam như Trại Phú Hải, Chuồng Cọp kiểu Pháp, Chuồng Cọp kiểu Mỹ đã được xây dựng.',
      'Suốt hơn một thế kỷ, khoảng 20.000 người Việt Nam thuộc nhiều thế hệ đã ngã xuống tại hòn đảo này, trong đó có những tấm gương kiên trung như Lê Hồng Phong, Nguyễn An Ninh, Võ Thị Sáu. Sau năm 1975, di tích được bảo tồn nguyên trạng như một bản cáo trạng đanh thép chống chiến tranh và tra tấn.',
    ],
    historicalReflection:
      'Giữa biển khơi biệt lập, khí tiết con người vẫn sáng ngời hơn mọi xiềng xích và song sắt.',
    highlights: [
      {
        title: 'Trại Phú Hải (Banh 1)',
        detail:
          'Trại giam lâu đời nhất tại Côn Đảo với hầm xay lúa, khu biệt giam và câu chuyện về những lớp học văn hóa bí mật.',
      },
      {
        title: 'Khu Chuồng Cọp kiểu Pháp & Chuồng Cọp kiểu Mỹ',
        detail:
          'Hệ thống phòng giam có song sắt trên trần để cai ngục giám sát từ phía trên, từng gây chấn động dư luận quốc tế năm 1970.',
      },
      {
        title: 'Nghĩa trang Hàng Dương & Cầu tàu 914',
        detail:
          'Nơi an nghỉ của gần 2.000 ngôi mộ liệt sĩ và chứng tích con đường đá 914 người tù đã ngã xuống khi xây dựng.',
      },
    ],
    practicalInfo: {
      address: 'Đường Nguyễn Chí Thanh, trung tâm huyện Côn Đảo, tỉnh Bà Rịa - Vũng Tàu',
      openingHours: '07:30 – 11:30 và 13:30 – 17:00 hằng ngày (Nghĩa trang Hàng Dương mở đến 22:00)',
      ticketPrice: '50.000 VNĐ / người (vé liên tuyến tham quan các điểm di tích chính)',
      idealDuration: '3 – 4 tiếng cho toàn bộ cụm trại giam và bảo tàng',
    },
    guidelines: {
      dressCode: 'Trang phục chỉnh tề, kín đáo; nếu viếng Nghĩa trang Hàng Dương buổi tối nên chọn đồ giản dị, lịch sự.',
      photography: 'Hạn chế chụp ảnh cận cảnh các tượng sáp tái hiện cảnh tra tấn với thái độ thiếu trang trọng.',
      guideService: 'Nên đặt thuyết minh viên tại Bảo tàng Côn Đảo để nắm rõ mạch thời gian giữa các trại giam.',
      specialNote: 'Bảo vệ môi trường đảo: không đốt quá nhiều vàng mã, ưu tiên dâng hoa tươi và nén hương thơm.',
    },
  },
  {
    id: 'phu-quoc',
    name: 'Di tích Lịch sử Nhà tù Phú Quốc',
    location: 'Phường An Thới, TP. Phú Quốc, Kiên Giang',
    country: 'Việt Nam',
    vietnamZone: 'south',
    vietnamZoneLabel: 'Miền Nam',
    era: 'reunification-war',
    coordinates: { lat: 10.0442, lng: 104.0172 },
    category: 'prison',
    categoryLabel: 'Di tích Nhà tù & Giam giữ',
    period: '1953 – 1973',
    imageUrl: '/src/assets/images/hd_phu_quoc_1797341809729.jpg',
    imageCaption: 'Bia đá Trại giam Phú Quốc cùng chòi canh gác và hàng rào kẽm gai tái hiện.',
    summary:
      'Trại giam tù binh lớn nhất miền Nam trong chiến tranh với 12 phân khu giam giữ hơn 40.000 lượt chiến sĩ cách mạng, được xếp hạng Di tích Quốc gia đặc biệt năm 2014.',
    historicalStory: [
      'Khởi đầu là trại giam Cây Dừa do thực dân Pháp lập năm 1953 và mở rộng quy mô lớn từ năm 1967 dưới thời Việt Nam Cộng hòa, Nhà tù Phú Quốc từng có diện tích hơn 400 ha với hàng chục lớp hàng rào kẽm gai bao quanh.',
      'Trong thời gian tồn tại đến Hiệp định Paris 1973, hàng nghìn chiến sĩ đã hy sinh trước những hình thức tra tấn tàn khốc như chuồng cọp kẽm gai ngoài nắng biển. Dù vậy, ý chí vượt ngục của tù nhân vẫn tạo nên đường hầm thoát hiểm kỳ tích dài hơn 120m đào bằng thìa sắt ở phân khu B2.',
    ],
    historicalReflection:
      'Giữa nắng gió đảo ngọc hôm nay, những hàng rào kẽm gai lặng im nhắc nhớ giá trị thiêng liêng của tự do và nhân quyền.',
    highlights: [
      {
        title: 'Khu phục dựng Chuồng cọp kẽm gai & Nhà giam Phân khu B2',
        detail:
          'Không gian trưng bày ngoài trời tái hiện điều kiện giam giữ khắc nghiệt dưới trời nắng gắt miền biển Tây Nam.',
      },
      {
        title: 'Đường hầm vượt ngục huyền thoại năm 1969',
        detail:
          'Mô hình đường hầm bí mật do các chiến sĩ dùng ca nhôm, thìa ăn cơm đào xuyên lòng đất cát suốt nhiều tháng trời.',
      },
      {
        title: 'Nghĩa trang Liệt sĩ & Đài Tưởng niệm nắm tay quyết thắng',
        detail:
          'Nơi an nghỉ của hàng nghìn liệt sĩ được quy tập từ khu vực Đồi Sim liền kề trại giam.',
      },
    ],
    practicalInfo: {
      address: 'Số 350 đường Nguyễn Văn Cừ, phường An Thới, thành phố Phú Quốc, tỉnh Kiên Giang',
      openingHours: '08:00 – 11:30 và 13:30 – 17:00 hằng ngày',
      ticketPrice: 'Miễn phí vé vào cổng (du khách có thể đóng góp tùy tâm vào quỹ bảo tồn di tích)',
      idealDuration: '1,5 – 2 tiếng',
    },
    guidelines: {
      dressCode: 'Mặc trang phục lịch sự, thoáng mát nhưng kín đáo; nên đội mũ và mang nước uống khi đi qua khu vực sân nắng.',
      photography: 'Không tạo dáng phản cảm hoặc cười đùa khi chụp ảnh cạnh các mô hình tra tấn tái hiện.',
      guideService: 'Có thuyết minh viên của Bảo tàng Kiên Giang tại cổng chính giúp giải thích chi tiết từng phân khu.',
      specialNote: 'Khu vực có nhiều mô hình sáp tái hiện hình phạt nặng nề, phụ huynh cần cân nhắc trước khi dẫn trẻ nhỏ vào phòng biệt giam.',
    },
  },
  {
    id: 'ba-chuc',
    name: 'Khu chứng tích Nhà mồ Ba Chúc',
    location: 'Thị trấn Ba Chúc, huyện Tri Tôn, An Giang',
    country: 'Việt Nam',
    vietnamZone: 'south',
    vietnamZoneLabel: 'Miền Nam',
    era: 'peace-remembrance',
    coordinates: { lat: 10.4939, lng: 104.9064 },
    category: 'disaster',
    categoryLabel: 'Vùng Đất Thảm họa',
    period: 'Tháng 4/1978 – Nay',
    imageUrl: '/assets/aistudio/nh__m__ba_ch_c_98211b8d.jpg',
    imageCaption: 'Kiến trúc Nhà mồ Ba Chúc hình đóa sen trắng dưới chân núi Tượng, An Giang.',
    summary:
      'Chứng tích đau thương về cuộc thảm sát 3.157 người dân vô tội do quân Pol Pot gây ra tháng 4/1978 tại vùng biên giới Tây Nam, được bảo tồn để tưởng niệm và nhắc nhớ bài học bảo vệ hòa bình.',
    historicalStory: [
      'Từ ngày 18 đến 30 tháng 4 năm 1978, lực lượng Khmer Đỏ tràn qua biên giới vào xã Ba Chúc (huyện Tri Tôn, An Giang), sát hại dã man 3.157 thường dân vô tội, kể cả những người đang lánh nạn trong chùa Phi Lai và chùa Tam Bửu.',
      'Năm 1979, Nhà mồ Ba Chúc được xây dựng với kiến trúc bát giác như một đóa sen trắng thanh khiết nâng đỡ 8 bàn tay hướng lên trời, bảo quản hơn 1.150 bộ hài cốt nạn nhân chưa xác định được thân nhân như một lời chứng lịch sử không thể lãng quên nơi phên giậu Tổ quốc.',
    ],
    historicalReflection:
      'Đóa sen trắng dưới chân núi Tượng cầu nguyện cho hương linh những người đã khuất và cho biên cương mãi mãi bình yên.',
    highlights: [
      {
        title: 'Nhà mồ Ba Chúc kiến trúc đóa sen bát giác',
        detail:
          'Công trình trung tâm trang nghiêm nằm giữa hồ nước tĩnh lặng, lưu giữ hài cốt các nạn nhân trong khung kính bảo quản đặc biệt.',
      },
      {
        title: 'Chùa Phi Lai & Chùa Tam Bửu',
        detail:
          'Hai ngôi cổ tự liền kề vẫn giữ lại nhiều vết tích lịch sử trên tường gạch và cột gỗ từ những ngày tháng 4 năm 1978.',
      },
      {
        title: 'Nhà trưng bày Chứng tích Ba Chúc',
        detail:
          'Trưng bày hình ảnh tư liệu, hiện vật sinh hoạt của người dân cùng bản đồ diễn biến chiến tranh bảo vệ biên giới Tây Nam.',
      },
    ],
    practicalInfo: {
      address: 'Đường Ngô Lợi, thị trấn Ba Chúc, huyện Tri Tôn, tỉnh An Giang',
      openingHours: '07:00 – 17:00 hằng ngày',
      ticketPrice: 'Miễn phí vé vào cổng',
      idealDuration: '1 – 1,5 tiếng',
    },
    guidelines: {
      dressCode: 'Bắt buộc ăn mặc kín đáo, trang nghiêm (áo có tay, quần hoặc váy dài) khi bước vào khu nhà mồ và hai ngôi chùa liền kề.',
      photography: 'Tuyệt đối không chụp ảnh phản cảm bên trong khu vực tủ kính bảo quản hài cốt; nên giữ lòng thành kính.',
      guideService: 'Có cán bộ Ban Quản lý Di tích thuyết minh về lịch sử vùng Thất Sơn và biến cố năm 1978.',
      specialNote: 'Không gian có tính chất tâm linh và chứng tích rất xúc động, cần giữ yên lặng tuyệt đối trong suốt quá trình viếng thăm.',
    },
  },
  {
    id: 'bao-linda-1997',
    name: 'Khu tưởng niệm bão Linda năm 1997',
    location: 'Cà Mau & Bạc Liêu (Cửa biển Sông Đốc)',
    country: 'Việt Nam',
    vietnamZone: 'south',
    vietnamZoneLabel: 'Miền Nam',
    era: 'peace-remembrance',
    coordinates: { lat: 9.0417, lng: 104.8286 },
    category: 'disaster',
    categoryLabel: 'Vùng Đất Thảm họa',
    period: '02/11/1997 – Nay',
    imageUrl: '/assets/real/linda_bia_tt.jpg',
    imageCaption: 'Bia tưởng niệm nạn nhân bão Linda năm 1997 với phù điêu sóng dữ và thuyền ngư dân tại vùng biển Tây Nam bộ.',
    summary:
      'Công trình tưởng niệm gần 3.000 người tử nạn và mất tích trong thảm họa thiên nhiên cơn bão số 5 (Linda) đổ bộ vùng biển Tây Nam bộ ngày 2/11/1997.',
    historicalStory: [
      'Đầu tháng 11 năm 1997, cơn bão số 5 mang tên quốc tế Linda bất ngờ tràn vào vùng biển Cà Mau, Bạc Liêu, Kiên Giang—nơi hàng trăm năm ít khi có bão lớn đổ bộ trực tiếp. Hàng nghìn tàu cá đánh bắt xa bờ đang hoạt động ngoài khơi không kịp vào bờ trú ẩn.',
      'Thảm họa đã cướp đi sinh mạng và khiến hàng nghìn ngư dân vĩnh viễn nằm lại giữa biển khơi, để lại nỗi đau khắc khoải tại các làng chài như Sông Đốc (Cà Mau) và Gành Hào (Bạc Liêu). Khu tưởng niệm tại cửa biển Sông Đốc cùng lễ cầu siêu thường niên vào đầu tháng 11 trở thành biểu tượng của tình nghĩa đồng bào và bài học phòng chống thiên tai trên biển.',
    ],
    historicalReflection:
      'Đứng trước cửa biển chiều lặng sóng, lòng biết ơn gửi tới sự bao dung của đồng bào cả nước và lời cầu bình an cho mỗi chuyến tàu ra khơi.',
    highlights: [
      {
        title: 'Đài Tưởng niệm & Bia ghi danh nạn nhân bão Linda tại Sông Đốc',
        detail:
          'Công trình hướng mặt ra cửa biển Tây, nơi thân nhân thường ra thắp hương và gửi hoa xuống dòng nước tưởng nhớ người thân mất tích.',
      },
      {
        title: 'Lễ tưởng niệm & Thả hoa đăng ngày 2/11 hằng năm',
        detail:
          'Nghi thức tâm linh trang trọng của ngư dân vùng biển Cà Mau – Bạc Liêu hướng về những người con bám biển năm 1997.',
      },
      {
        title: 'Cửa biển Sông Đốc & Đời sống làng chài hồi sinh',
        detail:
          'Chứng kiến sự vươn lên mạnh mẽ của cảng cá sầm uất nhất Cà Mau cùng hệ thống cảnh báo bão và cứu hộ hiện đại ngày nay.',
      },
    ],
    practicalInfo: {
      address: 'Khu vực cửa biển Sông Đốc, thị trấn Sông Đốc, huyện Trần Văn Thời, tỉnh Cà Mau (cùng cụm bia tưởng niệm tại Gành Hào, Bạc Liêu)',
      openingHours: 'Mở cửa tự do cả ngày (nên viếng thăm sáng sớm hoặc chiều dịu 15:30 – 17:30)',
      ticketPrice: 'Miễn phí tham quan, dâng hương',
      idealDuration: '45 phút – 1 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục gọn gàng, lịch sự; phù hợp không gian tưởng niệm tâm linh của bà con ngư dân vùng biển.',
      photography: 'Hỏi phép trước khi ghi hình cận mặt thân nhân đang làm lễ cầu siêu hoặc thắp hương tưởng niệm.',
      guideService: 'Có thể trò chuyện lắng nghe câu chuyện ký ức trực tiếp từ người dân và ban quản lý cảng cá Sông Đốc.',
      specialNote: 'Khu vực ven biển nhiều gió, nên bảo quản hương nến cẩn thận và giữ gìn vệ sinh môi trường biển sạch đẹp.',
    },
  },
  {
    id: 'tham-sat-kham-thien',
    name: 'Đài tưởng niệm nạn nhân bom B52 phố Khâm Thiên',
    location: 'Quận Đống Đa, Hà Nội',
    country: 'Việt Nam',
    vietnamZone: 'north',
    vietnamZoneLabel: 'Miền Bắc',
    era: 'reunification-war',
    coordinates: { lat: 21.0188, lng: 105.8386 },
    category: 'memorial',
    categoryLabel: 'Không Gian Tưởng Niệm',
    period: '26/12/1972 – Nay',
    imageUrl: '/assets/real/kham_thien.jpg',
    imageCaption: 'Tượng đài người mẹ bế con trên nền đất số nhà 47–51 phố Khâm Thiên, Hà Nội.',
    summary:
      'Địa chỉ tưởng niệm 287 thường dân thiệt mạng đêm 26/12/1972 khi máy bay B-52 rải thảm hủy diệt khu dân cư phố Khâm Thiên trong chiến dịch 12 ngày đêm.',
    historicalStory: [
      'Đêm 26 tháng 12 năm 1972, trong cao điểm chiến dịch "Hà Nội – Điện Biên Phủ trên không", hàng loạt máy bay B-52 đã ném bom rải thảm dọc khu phố lao động đông đúc Khâm Thiên. Chỉ trong ít phút, 287 người dân thiệt mạng, hàng trăm người bị thương và hơn 500 ngôi nhà bị phá hủy hoàn toàn.',
      'Ngay trên nền đất trống của ba số nhà 47, 49 và 51 bị san phẳng năm xưa, bức tượng người mẹ bế đứa con nhỏ được dựng lên năm 1973. Mặt sau bia đá khắc dòng chữ trang nghiêm nhắc nhớ về một đêm đau thương nhưng không khuất phục của Thủ đô.',
    ],
    historicalReflection:
      'Giữa con phố nhộn nhịp hôm nay, khoảng sân nhỏ Khâm Thiên nhắc ta trân trọng từng buổi sáng bình yên không còn tiếng còi báo động.',
    highlights: [
      {
        title: 'Tượng đài Người mẹ bế con',
        detail:
          'Bức tượng đồng khắc họa câu chuyện có thật trong đêm 26/12/1972 về người mẹ lấy thân mình che chở cho con giữa làn bom B-52.',
      },
      {
        title: 'Vị trí ba số nhà 47, 49 và 51',
        detail:
          'Nền móng cũ bị bom xóa sổ được giữ lại thành không gian tưởng niệm mở ngay mặt phố Khâm Thiên.',
      },
      {
        title: 'Lễ tưởng niệm tối 26/12 hằng năm',
        detail:
          'Nhân dân khu phố, cựu chiến binh và học sinh Hà Nội thường dâng hoa cúc và thắp hương tưởng nhớ 287 nạn nhân.',
      },
    ],
    practicalInfo: {
      address: 'Số 47–51 phố Khâm Thiên, phường Khâm Thiên, quận Đống Đa, Hà Nội',
      openingHours: 'Mở cửa tự do hằng ngày',
      ticketPrice: 'Miễn phí tham quan, dâng hương',
      idealDuration: '20 – 30 phút',
    },
    guidelines: {
      dressCode: 'Trang phục gọn gàng, lịch sự khi dừng chân dâng hương.',
      photography: 'Giữ góc chụp trang nghiêm, tránh tạo dáng vui đùa trước khu vực tượng đài.',
      guideService: 'Có bảng thông tin lịch sử ngắn gọn tại khuôn viên di tích.',
      specialNote: 'Đài tưởng niệm nằm sát mặt phố đông xe cộ, vui lòng gửi xe đúng nơi quy định và giữ trật tự.',
    },
  },
  {
    id: 'bach-mai-1972',
    name: 'Khu tưởng niệm Bệnh viện Bạch Mai 1972',
    location: 'Quận Đống Đa, Hà Nội',
    country: 'Việt Nam',
    vietnamZone: 'north',
    vietnamZoneLabel: 'Miền Bắc',
    era: 'reunification-war',
    coordinates: { lat: 21.0022, lng: 105.8407 },
    category: 'memorial',
    categoryLabel: 'Không Gian Tưởng Niệm',
    period: '22/12/1972 – Nay',
    imageUrl: '/assets/real/bach_mai_1972.jpg',
    imageCaption: 'Ảnh tư liệu Bệnh viện Bạch Mai bị tàn phá sau trận ném bom B-52 rạng sáng 22/12/1972.',
    summary:
      'Dấu tích và bia tưởng niệm ghi nhớ 28 cán bộ, y bác sĩ, nhân viên y tế cùng bệnh nhân hy sinh khi Bệnh viện Bạch Mai bị bom B-52 đánh sập tháng 12/1972.',
    historicalStory: [
      'Rạng sáng ngày 22 tháng 12 năm 1972, máy bay B-52 dội hơn 100 quả bom xuống khuôn viên Bệnh viện Bạch Mai—một cơ sở y tế dân sự lớn nhất miền Bắc. Các khoa Da liễu, Tai – Mũi – Họng, nhà điều trị và nhiều hầm trú ẩn bị phá hủy nặng nề.',
      '28 bác sĩ, y tá, kỹ thuật viên và nhân viên phục vụ đã vĩnh viễn nằm xuống ngay trong giờ trực cứu người. Ngày nay, tượng đài và bia tưởng niệm đặt trong khuôn viên bệnh viện trở thành nơi tri ân những người thầy thuốc giữ trọn lời thề giữa bom đạn.',
    ],
    historicalReflection:
      'Mỗi khi bước qua hàng cây tĩnh lặng giữa lòng bệnh viện hiện đại, lòng lại lặng đi trước sự hy sinh thầm lặng của những người khoác áo blouse trắng.',
    highlights: [
      {
        title: 'Bia tưởng niệm 28 liệt sĩ ngành y',
        detail:
          'Ghi danh những bác sĩ, y tá, dược sĩ và nhân viên y tế hy sinh ngày 22/12/1972 trong khuôn viên bệnh viện.',
      },
      {
        title: 'Ký ức hầm trú ẩn và phòng trực thời chiến',
        detail:
          'Câu chuyện GS. Đỗ Doãn Đại cùng tập thể y bác sĩ vừa cấp cứu bệnh nhân vừa đào bới cứu đồng nghiệp giữa đống đổ nát.',
      },
    ],
    practicalInfo: {
      address: 'Số 78 đường Giải Phóng, phường Phương Mai, quận Đống Đa, Hà Nội',
      openingHours: 'Không gian tưởng niệm mở trong khuôn viên bệnh viện (nên ghé ban ngày 07:30 – 17:00)',
      ticketPrice: 'Miễn phí',
      idealDuration: '20 – 30 phút',
    },
    guidelines: {
      dressCode: 'Ăn mặc lịch sự, nhẹ nhàng.',
      photography: 'Không chụp ảnh làm phiền bệnh nhân và hoạt động khám chữa bệnh xung quanh.',
      guideService: 'Có thể tham khảo tư liệu tại nhà truyền thống khi liên hệ trước.',
      specialNote: 'Vì là khuôn viên bệnh viện đang hoạt động, hãy giữ yên lặng tuyệt đối và di chuyển gọn gàng.',
    },
  },
  {
    id: 'vi-xuyen',
    name: 'Nghĩa trang Liệt sĩ Quốc gia Vị Xuyên',
    location: 'Huyện Vị Xuyên, Hà Giang',
    country: 'Việt Nam',
    vietnamZone: 'north',
    vietnamZoneLabel: 'Miền Bắc',
    era: 'peace-remembrance',
    coordinates: { lat: 22.7654, lng: 104.9803 },
    category: 'memorial',
    categoryLabel: 'Không Gian Tưởng Niệm',
    period: '1979–1989 · Khởi công 1990',
    imageUrl: '/assets/real/vi_xuyen.jpg',
    imageCaption: 'Cán bộ chiến sĩ nghiêm trang tưởng niệm trước các phần mộ trắng tại Nghĩa trang Liệt sĩ Quốc gia Vị Xuyên.',
    summary:
      'Nơi yên nghỉ của hơn 1.800 liệt sĩ chiến đấu bảo vệ biên giới phía Bắc tại mặt trận Vị Xuyên—nơi còn hàng nghìn phần mộ chưa xác định được thông tin.',
    historicalStory: [
      'Trong suốt thập niên 1980, mặt trận Vị Xuyên (Hà Giang) với các cao điểm 1509, 685, 772 và Đồi Đài là chiến trường ác liệt bậc nhất trong cuộc chiến bảo vệ biên giới phía Bắc. Hàng nghìn cán bộ, chiến sĩ đã ngã xuống với lời thề "Sống bám đá đánh giặc, chết hóa đá bất tử".',
      'Khởi công năm 1990 và liên tục được mở rộng, Nghĩa trang Liệt sĩ Quốc gia Vị Xuyên hiện là nơi quy tụ hơn 1.800 phần mộ liệt sĩ từ khắp các tỉnh thành. Công tác tìm kiếm, quy tập hài cốt liệt sĩ từ các hốc đá, chiến hào biên giới vẫn lặng lẽ tiếp diễn đến tận hôm nay.',
    ],
    historicalReflection:
      'Hàng bia trắng tựa lưng vào dãy núi đá biên cương nhắc nhở rằng từng tấc đất phía Bắc đều thấm đẫm mồ hôi và máu xương của thế hệ trẻ.',
    highlights: [
      {
        title: 'Đài Tổ quốc ghi công & Đền thờ liệt sĩ',
        detail:
          'Không gian hành lễ trang nghiêm hướng thẳng lên dãy núi biên giới Thanh Thủy.',
      },
      {
        title: 'Khu mộ liệt sĩ chưa xác định được thông tin',
        detail:
          'Hàng trăm bia mộ khắc chung một dòng chữ khiến bất cứ ai đến viếng cũng lặng người.',
      },
      {
        title: 'Kết nối Đài hương cao điểm 468',
        detail:
          'Thường được viếng chung trong hành trình về nguồn lên xã Thanh Thủy ngắm toàn cảnh chiến trường xưa.',
      },
    ],
    practicalInfo: {
      address: 'Km18 Quốc lộ 2, thị trấn Vị Xuyên, huyện Vị Xuyên, tỉnh Hà Giang',
      openingHours: '07:00 – 17:30 hằng ngày',
      ticketPrice: 'Miễn phí tham quan, dâng hương',
      idealDuration: '45 phút – 1 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục kín đáo, trang nghiêm; hạn chế màu sắc sặc sỡ.',
      photography: 'Chụp ảnh giữ thái độ thành kính; tránh đứng quay lưng vào bia mộ để tạo dáng.',
      guideService: 'Có ban quản lý nghĩa trang trực tiếp hỗ trợ thắp hương và tìm vị trí phần mộ.',
      specialNote: 'Dịp 12/7 (giỗ trận Vị Xuyên) và 27/7 rất đông cựu chiến binh, nên giữ trật tự và đi lại nhẹ nhàng.',
    },
  },
  {
    id: 'bao-tang-b52',
    name: 'Bảo tàng Chiến thắng B52',
    location: 'Quận Ba Đình, Hà Nội',
    country: 'Việt Nam',
    vietnamZone: 'north',
    vietnamZoneLabel: 'Miền Bắc',
    era: 'reunification-war',
    coordinates: { lat: 21.0369, lng: 105.8189 },
    category: 'war',
    categoryLabel: 'Di Tích Chiến Tranh',
    period: '1972 · Khánh thành 1997',
    imageUrl: '/assets/real/bao_tang_b52.jpg',
    imageCaption: 'Khu trưng bày bệ phóng tên lửa SAM-2 trước mặt tiền Bảo tàng Chiến thắng B52, Hà Nội.',
    summary:
      'Bảo tàng lưu giữ xác pháo đài bay B-52G cùng hiện vật phòng không kể lại 12 ngày đêm cuối tháng 12/1972 trên bầu trời Hà Nội.',
    historicalStory: [
      'Khánh thành ngày 22/12/1997, Bảo tàng Chiến thắng B52 tái hiện toàn diện chiến dịch phòng không bảo vệ Thủ đô cuối năm 1972. Không gian ngoài trời nổi bật với bệ phóng tên lửa phòng không, pháo cao xạ, radar và mảnh xác máy bay B-52G bị bắn rơi tại chỗ.',
      'Bên trong nhà trưng bày là hàng trăm bức ảnh, kỷ vật đời thường của người Hà Nội thời sơ tán, tiếng còi báo động gốc và bản đồ trận đánh đêm lịch sử giúp thế hệ trẻ hình dung rõ sự khắc nghiệt của cuộc chiến.',
    ],
    historicalReflection:
      'Đứng cạnh xác thép khổng lồ của chiếc B-52 giữa khu phố yên bình, ta hiểu vì sao Hà Nội từng được gọi là thành phố của bản lĩnh và khát vọng hòa bình.',
    highlights: [
      {
        title: 'Xác máy bay B-52G ngoài trời',
        detail:
          'Mảnh thân và động cơ pháo đài bay được giữ nguyên trạng từ trận đánh đêm tháng 12/1972.',
      },
      {
        title: 'Hệ thống tên lửa SAM-2 và radar dẫn đường',
        detail:
          'Tổ hợp vũ khí phòng không từng làm nên "lưới lửa" bảo vệ bầu trời Thủ đô.',
      },
      {
        title: 'Sa bàn trận chiến 12 ngày đêm',
        detail:
          'Mô hình tương tác trực quan tái hiện các đợt không kích và cách quân dân Hà Nội ứng phó.',
      },
    ],
    practicalInfo: {
      address: 'Số 157 phố Đội Cấn, phường Đội Cấn, quận Ba Đình, Hà Nội',
      openingHours: '08:00 – 11:30 và 13:30 – 16:30 (mở cửa trừ thứ Hai và thứ Sáu)',
      ticketPrice: 'Miễn phí vé vào cổng',
      idealDuration: '1 – 1,5 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục lịch sự, thoải mái phù hợp tham quan bảo tàng.',
      photography: 'Được phép chụp ảnh không dùng đèn flash ở khu vực trưng bày hiện vật.',
      guideService: 'Có thể đăng ký thuyết minh đoàn trước khi đến.',
      specialNote: 'Gần hồ Hữu Tiệp (nơi còn mảnh xác B-52 giữa lòng hồ), có thể kết hợp đi bộ tham quan.',
    },
  },
  {
    id: 'bao-tang-lich-su-quan-su',
    name: 'Bảo tàng Lịch sử Quân sự Việt Nam',
    location: 'Quận Nam Từ Liêm, Hà Nội',
    country: 'Việt Nam',
    vietnamZone: 'north',
    vietnamZoneLabel: 'Miền Bắc',
    era: 'peace-remembrance',
    coordinates: { lat: 21.0067, lng: 105.7586 },
    category: 'war',
    categoryLabel: 'Di Tích Chiến Tranh',
    period: '1956 · Cơ sở mới 2024',
    imageUrl: '/assets/real/bao_tang_lsqs.png',
    imageCaption: 'Toàn cảnh Bảo tàng Lịch sử Quân sự Việt Nam với Tháp Chiến thắng 45 m trên Đại lộ Thăng Long, Hà Nội.',
    summary:
      'Một trong sáu bảo tàng quốc gia lớn nhất Việt Nam, mở cửa cơ sở mới năm 2024 với hàng nghìn hiện vật, bảo vật quốc gia từ buổi đầu dựng nước đến hiện đại.',
    historicalStory: [
      'Được xây dựng mới trên diện tích hơn 38 ha dọc Đại lộ Thăng Long và đón khách từ tháng 11/2024, Bảo tàng Lịch sử Quân sự Việt Nam có kiến trúc hiện đại biểu trưng cho hòa bình với điểm nhấn Tháp Chiến thắng cao 45 m.',
      'Bảo tàng trưng bày hơn 150.000 hiện vật, trong đó có 4 bảo vật quốc gia như máy bay MiG-21 số hiệu 4324, 5121 và xe tăng T-54B số hiệu 843, cùng không gian sa bàn và trình chiếu tư liệu sống động tái hiện chiều dài lịch sử bảo vệ đất nước.',
    ],
    historicalReflection:
      'Từ những hiện vật thô sơ đến những lá thư thời chiến còn nguyên nét mực, bảo tàng nối liền quá khứ hào hùng với hiện tại hòa bình.',
    highlights: [
      {
        title: 'Tháp Chiến thắng 45 m & Quảng trường ngoài trời',
        detail:
          'Không gian trưng bày máy bay, xe tăng và khí tài quy mô lớn giữa sân kiến trúc mở.',
      },
      {
        title: '4 Bảo vật Quốc gia về lịch sử hiện đại',
        detail:
          'Gồm MiG-21 (4324 & 5121), xe tăng T-54B (843) và bản đồ Quyết tâm chiến đấu Chiến dịch Hồ Chí Minh.',
      },
      {
        title: 'Không gian trưng bày "Bầu trời hòa bình" & 6 chủ đề lịch sử',
        detail:
          'Dẫn dắt khách tham quan theo dòng thời gian từ thời đại Hùng Vương đến thế kỷ XXI.',
      },
    ],
    practicalInfo: {
      address: 'Km6+500 Đại lộ Thăng Long, phường Tây Mỗ và Đại Mỗ, quận Nam Từ Liêm, Hà Nội',
      openingHours: '08:00 – 11:30 và 13:00 – 16:30 (tạm nghỉ thứ Hai và thứ Sáu)',
      ticketPrice: '40.000 VNĐ / người lớn (miễn phí một số đối tượng ưu tiên theo quy định)',
      idealDuration: '2,5 – 3,5 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục kín đáo, lịch sự; nên đi giày thể thao vì khuôn viên rất rộng.',
      photography: 'Được phép chụp ảnh kỷ niệm; không leo trèo hay chạm tay lên hiện vật khí tài.',
      guideService: 'Có audio guide và đội ngũ thuyết minh viên theo giờ.',
      specialNote: 'Cuối tuần lượng khách rất đông, nên đến sớm đầu giờ sáng để có trải nghiệm yên tĩnh hơn.',
    },
  },
  {
    id: 'nghia-trang-truong-son',
    name: 'Nghĩa trang Liệt sĩ Quốc gia Trường Sơn',
    location: 'Huyện Gio Linh, Quảng Trị',
    country: 'Việt Nam',
    vietnamZone: 'central',
    vietnamZoneLabel: 'Miền Trung',
    era: 'reunification-war',
    coordinates: { lat: 16.9242, lng: 106.9562 },
    category: 'memorial',
    categoryLabel: 'Không Gian Tưởng Niệm',
    period: 'Khởi công 1975 – Khánh thành 1977',
    imageUrl: '/assets/real/nghia_trang_truong_son.jpg',
    imageCaption: 'Những hàng mộ đá thẳng tắp dưới tán thông xanh trong mưa tại Nghĩa trang Liệt sĩ Quốc gia Trường Sơn.',
    summary:
      'Nghĩa trang liệt sĩ quy mô lớn nhất Việt Nam, nơi quy tụ 10.263 phần mộ các anh hùng liệt sĩ đã hy sinh trên tuyến đường mòn Hồ Chí Minh huyền thoại.',
    historicalStory: [
      'Nằm trên đồi Bến Tắt cạnh đường Hồ Chí Minh lịch sử, Nghĩa trang Liệt sĩ Quốc gia Trường Sơn được xây dựng ngay sau ngày thống nhất (1975–1977) để quy tụ phần mộ các chiến sĩ bộ đội, thanh niên xung phong và dân công hỏa tuyến hy sinh dọc dãy Trường Sơn.',
      'Khuôn viên rộng hơn 39 ha dưới bóng rừng thông xanh ngát chia thành nhiều khu mộ theo từng tỉnh thành quê hương, hướng về Đài tưởng niệm trung tâm uy nghiêm—nơi đất trời Quảng Trị ru giấc ngàn thu cho hơn một vạn người con ưu tú.',
    ],
    historicalReflection:
      'Tiếng gió rì rào qua tán thông Bến Tắt như lời ru dịu dàng của núi rừng dành cho những người mãi ở lại tuổi đôi mươi.',
    highlights: [
      {
        title: 'Đài tưởng niệm trung tâm 32,5 m',
        detail:
          'Khối tượng đài màu trắng vươn cao trên đỉnh đồi trung tâm giữa năm khu mộ quy tụ.',
      },
      {
        title: 'Các khu mộ theo tỉnh thành',
        detail:
          '10.263 phần mộ được sắp xếp trang nghiêm theo quê quán giúp thân nhân dễ dàng tìm viếng.',
      },
      {
        title: 'Tháp chuông & Đền thờ Bác Hồ',
        detail:
          'Không gian lắng đọng trước khi bước xuống từng hàng bia mộ dưới tán thông.',
      },
    ],
    practicalInfo: {
      address: 'Đồi Bến Tắt, xã Linh Trường, huyện Gio Linh, tỉnh Quảng Trị (cạnh đường Hồ Chí Minh nhánh Đông)',
      openingHours: '07:00 – 17:30 hằng ngày',
      ticketPrice: 'Miễn phí tham quan, dâng hương',
      idealDuration: '1 – 1,5 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục lịch sự, kín đáo; nên mang mũ nón hoặc ô vì khuôn viên ngoài trời rộng.',
      photography: 'Giữ khoảng cách tôn trọng khi có thân nhân đang thắp hương bên phần mộ.',
      guideService: 'Có Ban Quản lý hỗ trợ sơ đồ khu mộ và nghi lễ dâng hương đoàn.',
      specialNote: 'Thường kết hợp cùng Nghĩa trang Đường 9, Cầu Hiền Lương và Thành cổ Quảng Trị trong cùng ngày.',
    },
  },
  {
    id: 'nghia-trang-duong-9',
    name: 'Nghĩa trang Liệt sĩ Quốc gia Đường 9',
    location: 'TP. Đông Hà, Quảng Trị',
    country: 'Việt Nam',
    vietnamZone: 'central',
    vietnamZoneLabel: 'Miền Trung',
    era: 'reunification-war',
    coordinates: { lat: 16.8266, lng: 107.0659 },
    category: 'memorial',
    categoryLabel: 'Không Gian Tưởng Niệm',
    period: '1965–1975 · Xây dựng 1983',
    imageUrl: '/assets/real/nghia_trang_duong_9.jpg',
    imageCaption: 'Đàn chim bồ câu trắng thanh bình trước tháp chuông tại Nghĩa trang Liệt sĩ Quốc gia Đường 9.',
    summary:
      'Nơi an nghỉ của gần 11.000 liệt sĩ từng chiến đấu trên mặt trận Đường 9 – Khe Sanh và làm nghĩa vụ quốc tế tại Lào.',
    historicalStory: [
      'Nằm sát Quốc lộ 9 lịch sử ở phía Tây thành phố Đông Hà, Nghĩa trang Liệt sĩ Quốc gia Đường 9 được khởi công năm 1983 để đón nhận phần mộ hơn 10.400 cán bộ, chiến sĩ hy sinh dọc tuyến Đường 9 – Quảng Trị và chiến trường Lào.',
      'Trong số đó có hàng nghìn ngôi mộ chưa xác định được đầy đủ thông tin. Hằng năm, tỉnh Quảng Trị vẫn tổ chức các lễ đón nhận, truy điệu trang trọng khi đội quy tập đưa thêm hài cốt liệt sĩ từ Lào về an táng tại đây.',
    ],
    historicalReflection:
      'Nhìn đàn chim bồ câu bay qua những hàng bia trắng thẳng tắp, khát vọng hòa bình của đất lửa Quảng Trị trở nên gần gũi và sâu sắc hơn bao giờ hết.',
    highlights: [
      {
        title: 'Khu hành lễ & Tháp chuông hòa bình',
        detail:
          'Điểm trung tâm diễn ra các lễ cầu siêu, truy điệu và dâng hoa tưởng niệm toàn quốc.',
      },
      {
        title: 'Hơn 3.000 phần mộ liệt sĩ chưa rõ thông tin',
        detail:
          'Nhắc nhớ hành trình dài đầy kiên nhẫn đi tìm tên tuổi cho đồng đội của thân nhân và cơ quan chức năng.',
      },
    ],
    practicalInfo: {
      address: 'Quốc lộ 9, Phường 4, thành phố Đông Hà, tỉnh Quảng Trị',
      openingHours: '07:00 – 17:30 hằng ngày',
      ticketPrice: 'Miễn phí tham quan, dâng hương',
      idealDuration: '45 phút – 1 tiếng',
    },
    guidelines: {
      dressCode: 'Ăn mặc trang nghiêm, lịch sự.',
      photography: 'Giữ không khí tĩnh lặng và tránh làm phiền các buổi lễ tưởng niệm.',
      guideService: 'Có cán bộ Ban Quản lý hướng dẫn sơ đồ khu mộ và hỗ trợ lễ viếng.',
      specialNote: 'Dễ dàng di chuyển từ trung tâm TP. Đông Hà trên trục đường đi Tà Cơn – Lao Bảo.',
    },
  },
  {
    id: 'nha-lao-thua-phu',
    name: 'Khu chứng tích Nhà lao Thừa Phủ',
    location: 'TP. Huế, Thừa Thiên Huế',
    country: 'Việt Nam',
    vietnamZone: 'central',
    vietnamZoneLabel: 'Miền Trung',
    era: 'foundation-colonial',
    coordinates: { lat: 16.4581, lng: 107.5892 },
    category: 'prison',
    categoryLabel: 'Nhà Tù & Nơi Giam Giữ',
    period: '1899 – 1975',
    imageUrl: '/assets/real/nha_lao_thua_phu.jpg',
    imageCaption: 'Dãy phòng giam thời Pháp thuộc được bảo tồn tại Khu chứng tích Lao Thừa Phủ, thành phố Huế.',
    summary:
      'Nhà giam lớn nhất miền Trung thời Pháp thuộc xây dựng năm 1899—nơi từng giam cầm Võ Nguyên Giáp, Nguyễn Chí Thanh, Tố Hữu và nhiều thế hệ trí thức yêu nước.',
    historicalStory: [
      'Khởi dựng năm 1899 trên nền trại Thủy Sư cũ của triều Nguyễn bên bờ Nam sông Hương, Lao Thừa Phủ nhanh chóng trở thành nhà tù khắc nghiệt bậc nhất Trung Kỳ. Hai cổng nhà lao từng được đắp hình hai quả bí với hàm ý "vào đây là bí đường ra".',
      'Thế nhưng chính nơi đây lại trở thành "trường học cách mạng", nơi các tù chính trị tổ chức học tập, sáng tác thơ ca và đấu tranh bền bỉ. Năm 2020, tỉnh Thừa Thiên Huế hoàn thành trùng tu Khu chứng tích và mở cửa đón khách tham quan miễn phí.',
    ],
    historicalReflection:
      'Giữa lòng Huế trầm mặc, những ô cửa song sắt xanh sẫm của Lao Thừa Phủ lưu giữ ý chí bền bỉ của những người trẻ năm xưa.',
    highlights: [
      {
        title: 'Hai cổng Lao Thừa Phủ biểu tượng quả bí',
        detail:
          'Chi tiết kiến trúc đặc trưng phản ánh cách thực dân Pháp áp chế tâm lý người tù.',
      },
      {
        title: 'Dãy phòng giam thời Pháp & buồng giam nhà thơ Tố Hữu',
        detail:
          'Được phục nguyên cùng tư liệu về những vần thơ Từ Ấy ra đời trong lao tù.',
      },
      {
        title: 'Tháp canh Tây Nam & không gian trưng bày hiện vật',
        detail:
          'Lưu giữ xiềng xích, ảnh tư liệu và danh sách các chiến sĩ từng bị giam giữ.',
      },
    ],
    practicalInfo: {
      address: 'Đường Lê Lai, phường Vĩnh Ninh, thành phố Huế, tỉnh Thừa Thiên Huế',
      openingHours: '07:30 – 11:30 và 13:30 – 17:00 hằng ngày',
      ticketPrice: 'Miễn phí vé tham quan',
      idealDuration: '45 phút – 1 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục gọn gàng, lịch sự.',
      photography: 'Được phép chụp ảnh kiến trúc và tư liệu; tránh đùa cợt trong không gian phòng giam.',
      guideService: 'Có bảng thuyết minh song ngữ Việt – Anh tại từng hạng mục.',
      specialNote: 'Nằm gần sông Hương và Quốc Học Huế, thuận tiện đi bộ kết hợp trong buổi sáng.',
    },
  },
  {
    id: 'doi-a-bia',
    name: 'Di tích Quốc gia Đồi A Bia (Cao điểm 937)',
    location: 'Huyện A Lưới, Thừa Thiên Huế',
    country: 'Việt Nam',
    vietnamZone: 'central',
    vietnamZoneLabel: 'Miền Trung',
    era: 'reunification-war',
    coordinates: { lat: 16.2564, lng: 107.175 },
    category: 'war',
    categoryLabel: 'Di Tích Chiến Tranh',
    period: 'Tháng 5/1969 – Nay',
    imageUrl: '/assets/real/doi_a_bia.jpg',
    imageCaption: 'Nhà bia tưởng niệm trên đỉnh cao điểm 937 (Đồi A Bia) giữa rừng già Trường Sơn, A Lưới.',
    summary:
      'Chiến trường cao điểm 937 giữa dãy Trường Sơn biên giới Việt – Lào, nơi diễn ra trận đánh khốc liệt tháng 5/1969 được quốc tế biết đến với tên gọi Đồi Thịt Băm (Hamburger Hill).',
    historicalStory: [
      'Tháng 5 năm 1969, trong suốt 10 ngày đêm giữa rừng rậm thung lũng A Sầu – A Lưới, quân dân ta (nòng cốt là Trung đoàn 3, Sư đoàn 324 và đồng bào các dân tộc địa phương) đã kiên cường phòng ngự trước hàng loạt đợt tấn công hỏa lực dữ dội của quân đội Mỹ tại cao điểm 937.',
      'Do mức độ thương vong quá nặng nề, lính Mỹ gọi ngọn đồi này là "Đồi Thịt Băm" (Hamburger Hill), biến trận đánh thành bước ngoặt lớn đối với dư luận phản chiến quốc tế. Ngày nay, đường lên đỉnh đồi đã được rà phá bom mìn sạch sẽ với hơn 850 bậc cấp dẫn tới nhà bia tưởng niệm tĩnh lặng giữa mây ngàn.',
    ],
    historicalReflection:
      'Từ một ngọn đồi từng phủ kín khói bom, màu xanh Trường Sơn đã hồi sinh lặng lẽ bao bọc nhà bia tưởng niệm trên đỉnh 937 m.',
    highlights: [
      {
        title: 'Nhà bia tưởng niệm đỉnh cao 937 m',
        detail:
          'Xây dựng ngay tại bãi đáp trực thăng cũ trên đỉnh đồi với tầm nhìn ôm trọn núi rừng A Lưới.',
      },
      {
        title: 'Dấu tích hố bom & chiến hào cũ',
        detail:
          'Vẫn còn in rõ dọc sườn đồi phủ cây xanh sau hơn nửa thế kỷ hòa bình.',
      },
      {
        title: 'Hành trình 850 bậc đá giữa rừng nguyên sinh',
        detail:
          'Cung đường leo núi ngắn giúp cảm nhận trực tiếp độ dốc khắc nghiệt của địa hình Trường Sơn.',
      },
    ],
    practicalInfo: {
      address: 'Thôn Lê Lộc, xã Hồng Bắc (khu vực thung lũng A Sầu), huyện A Lưới, tỉnh Thừa Thiên Huế',
      openingHours: 'Mở cửa ban ngày (nên xuất phát từ 07:30 – 14:30 để đảm bảo an toàn khi xuống núi)',
      ticketPrice: 'Miễn phí',
      idealDuration: '2 – 3 tiếng (kể cả thời gian leo bộ)',
    },
    guidelines: {
      dressCode: 'Giày bám đường, áo dài tay và quần gọn nhẹ; mang đủ nước uống.',
      photography: 'Giữ gìn cảnh quan rừng và dâng hương trang nghiêm tại nhà bia trên đỉnh.',
      guideService: 'Nên liên hệ Phòng Văn hóa huyện A Lưới hoặc người dẫn đường địa phương nếu đi theo đoàn.',
      specialNote: 'Thời tiết vùng núi có thể mưa nhanh buổi chiều, kiểm tra dự báo thời tiết trước khi khởi hành.',
    },
  },
  {
    id: 'phong-nhat-phong-nhi',
    name: 'Khu di tích thảm sát Phong Nhất – Phong Nhị',
    location: 'Thị xã Điện Bàn, Quảng Nam',
    country: 'Việt Nam',
    vietnamZone: 'central',
    vietnamZoneLabel: 'Miền Trung',
    era: 'reunification-war',
    coordinates: { lat: 15.9012, lng: 108.2571 },
    category: 'memorial',
    categoryLabel: 'Không Gian Tưởng Niệm',
    period: '12/02/1968 – Nay',
    imageUrl: '/assets/real/phong_nhat.jpg',
    imageCaption: 'Người dân địa phương và đoàn khách hòa bình quốc tế dâng hoa cúc tưởng niệm nạn nhân tại Phong Nhất – Phong Nhị.',
    summary:
      'Bia tưởng niệm ghi danh 74 thường dân vô tội thiệt mạng sáng 12/02/1968 tại hai làng Phong Nhất và Phong Nhị, nơi kết nối nhiều hoạt động tưởng niệm vì hòa bình Việt – Hàn.',
    historicalStory: [
      'Sáng ngày 12 tháng 2 năm 1968 (tức ngày 14 tháng Giêng năm Mậu Thân), 74 người dân vô tội tại hai thôn Phong Nhất và Phong Nhị—phần lớn là người già, phụ nữ và trẻ nhỏ—đã thiệt mạng trong một trận càn quét của lực lượng Thủy quân lục chiến Hàn Quốc tham chiến.',
      'Qua hơn nửa thế kỷ, nhà bia tưởng niệm nhỏ tại làng Phong Nhất – Phong Nhị trở thành nơi tổ chức lễ giỗ chung ngày 12/2 hằng năm, đón cả người dân quê hương lẫn nhiều đoàn cựu binh, học giả và tổ chức hòa bình từ Hàn Quốc đến cúi đầu tưởng niệm và đối thoại vì tương lai.',
    ],
    historicalReflection:
      'Những đóa cúc vàng đặt lặng lẽ bên bia tưởng niệm cho thấy ký ức đau thương có thể được gìn giữ bằng lòng nhân ái và tinh thần đối thoại hòa bình.',
    highlights: [
      {
        title: 'Nhà bia tưởng niệm 74 nạn nhân',
        detail:
          'Khắc rõ tên tuổi từng người dân thiệt mạng trong buổi sáng ngày 12/02/1968.',
      },
      {
        title: 'Lễ giỗ chung hằng năm ngày 12/02 (14 tháng Giêng)',
        detail:
          'Không gian gặp gỡ đầy xúc động giữa thân nhân hai làng và các tổ chức hòa bình quốc tế.',
      },
    ],
    practicalInfo: {
      address: 'Khối phố Phong Nhất và Phong Nhị, phường Điện An, thị xã Điện Bàn, tỉnh Quảng Nam',
      openingHours: 'Mở cửa tự do ban ngày',
      ticketPrice: 'Miễn phí',
      idealDuration: '30 – 45 phút',
    },
    guidelines: {
      dressCode: 'Trang phục giản dị, kín đáo và nhã nhặn.',
      photography: 'Hỏi phép trước khi ghi hình cận mặt thân nhân nạn nhân đang hành lễ.',
      guideService: 'Có thể tìm hiểu qua Ban Quản lý địa phương hoặc sách tư liệu tại Bảo tàng Điện Bàn.',
      specialNote: 'Đây là điểm tưởng niệm nằm sâu trong khu dân cư yên tĩnh; hãy di chuyển nhẹ nhàng và tôn trọng đời sống bà con.',
    },
  },
  {
    id: 'trai-giam-chi-hoa',
    name: 'Trại giam Chí Hòa (Khám Chí Hòa)',
    location: 'Quận 10, TP. Hồ Chí Minh',
    country: 'Việt Nam',
    vietnamZone: 'south',
    vietnamZoneLabel: 'Miền Nam',
    era: 'foundation-colonial',
    coordinates: { lat: 10.7811, lng: 106.6639 },
    category: 'prison',
    categoryLabel: 'Nhà Tù & Nơi Giam Giữ',
    period: '1943 – Nay',
    imageUrl: '/assets/real/chi_hoa.jpg',
    imageCaption: 'Góc nhìn từ trên cao kiến trúc hình bát giác độc đáo của Khám Chí Hòa giữa lòng TP. Hồ Chí Minh.',
    summary:
      'Công trình trại giam hình bát giác khởi công năm 1943 nổi tiếng với kiến trúc "trận đồ bát quái" và lịch sử giam giữ tù nhân chính trị qua hai thời kỳ kháng chiến.',
    historicalStory: [
      'Khởi công năm 1943 để thay thế Khám Lớn Sài Gòn cũ và hoàn thiện năm 1953, Khám Chí Hòa trải rộng khoảng 7 ha với 8 cạnh đều nhau cao 3 tầng, xoay quanh một tháp canh trung tâm. Thiết kế đặc biệt này vừa mô phỏng triết lý bát quái phương Đông vừa tạo sự kiểm soát khép kín hiếm thấy.',
      'Qua hai cuộc kháng chiến, nơi đây từng giam giữ nhiều chiến sĩ cách mạng, học sinh – sinh viên và nhân sĩ đấu tranh vì hòa bình. Do hiện vẫn thuộc quản lý an ninh (khu vực có kế hoạch di dời ra ngoại thành), du khách chủ yếu tìm hiểu lịch sử và quan sát kiến trúc từ bên ngoài.',
    ],
    historicalReflection:
      'Nhìn từ trên cao, khối kiến trúc bát giác lặng lẽ nằm giữa khu dân cư đông đúc Sài Gòn như một lát cắt độc đáo về kiến trúc và lịch sử đô thị.',
    highlights: [
      {
        title: 'Kiến trúc bát giác 8 cạnh khép kín',
        detail:
          'Giao thoa giữa kỹ thuật xây dựng kiên cố kiểu Pháp và bố cục tám quẻ phương Đông.',
      },
      {
        title: 'Tháp canh trung tâm cao hơn 20 m',
        detail:
          'Điểm quan sát bao quát toàn bộ 238 phòng giam và sân trong.',
      },
    ],
    practicalInfo: {
      address: 'Số 324 đường Hòa Hưng, Phường 13, Quận 10, TP. Hồ Chí Minh',
      openingHours: 'Không mở cửa tham quan tự do bên trong (chỉ quan sát kiến trúc bên ngoài)',
      ticketPrice: 'Không bán vé tham quan',
      idealDuration: '15 – 20 phút (dừng quan sát khu vực bên ngoài)',
    },
    guidelines: {
      dressCode: 'Trang phục lịch sự nơi công cộng.',
      photography: 'Không quay phim, chụp ảnh cận cảnh cổng gác hoặc khu vực cấm an ninh.',
      guideService: 'Tìm hiểu thêm qua tư liệu kiến trúc và bảo tàng lịch sử tại TP. HCM.',
      specialNote: 'Hiện là cơ sở quản lý nhà nước đang hoạt động, tuyệt đối tuân thủ biển báo an ninh bên ngoài.',
    },
  },
  {
    id: 'kham-lon-can-tho',
    name: 'Di tích lịch sử Khám Lớn Cần Thơ',
    location: 'Quận Ninh Kiều, TP. Cần Thơ',
    country: 'Việt Nam',
    vietnamZone: 'south',
    vietnamZoneLabel: 'Miền Nam',
    era: 'foundation-colonial',
    coordinates: { lat: 10.0329, lng: 105.7834 },
    category: 'prison',
    categoryLabel: 'Nhà Tù & Nơi Giam Giữ',
    period: '1878 – 1975',
    imageUrl: '/assets/real/kham_lon_can_tho.jpg',
    imageCaption: 'Cổng chính mang dòng chữ "Prison Provinciale" còn nguyên nét thời gian tại Khám Lớn Cần Thơ.',
    summary:
      'Nhà tù lớn nhất miền Tây Nam Bộ được thực dân Pháp xây dựng năm 1878, lưu giữ nhiều buồng giam, tường cao và chứng tích đấu tranh kiên cường của người miền Tây.',
    historicalStory: [
      'Xây dựng từ năm 1878 ngay trung tâm tỉnh lỵ Cần Thơ với bức tường gạch cao và dòng chữ "PRISON PROVINCIALE" trên cổng vòm, Khám Lớn Cần Thơ là trung tâm giam giữ, thẩm vấn quy mô lớn nhất vùng Hậu Giang qua hai thời kỳ kháng chiến.',
      'Nơi đây từng giam cầm nhiều nhà yêu nước nổi tiếng miền Tây như Lê Văn Nhung, Ngô Hữu Hạnh và hàng nghìn chiến sĩ vô danh. Năm 1996, Khám Lớn Cần Thơ được xếp hạng Di tích lịch sử Quốc gia.',
    ],
    historicalReflection:
      'Màu vôi vàng sậm và cổng vòm nhỏ nằm ngay góc phố sầm uất Ninh Kiều lưu lại khoảng lặng sâu sắc về cái giá của tự do ở vùng châu thổ Cửu Long.',
    highlights: [
      {
        title: 'Cổng vòm "Prison Provinciale"',
        detail:
          'Dấu tích kiến trúc Pháp nguyên bản hơn 140 năm tuổi ngay mặt đường Ngô Gia Tự.',
      },
      {
        title: 'Khu xà lim giam tù nhân chính trị',
        detail:
          'Không gian giam giữ chật hẹp còn nguyên song sắt và các mô hình phục dựng.',
      },
      {
        title: 'Bia tưởng niệm & Phòng trưng bày lịch sử',
        detail:
          'Ghi danh những chiến sĩ đã hy sinh ngay trong chốn ngục tù Cần Thơ.',
      },
    ],
    practicalInfo: {
      address: 'Số 8 đường Ngô Gia Tự, phường Tân An, quận Ninh Kiều, TP. Cần Thơ',
      openingHours: '08:00 – 11:00 và 14:00 – 17:00 (Thứ Ba đến Chủ nhật)',
      ticketPrice: 'Miễn phí vé vào cổng',
      idealDuration: '45 phút – 1 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục kín đáo, lịch sự.',
      photography: 'Chụp ảnh giữ sự tôn trọng tại khu vực bia tưởng niệm và phòng giam.',
      guideService: 'Có thuyết minh viên Bảo tàng TP. Cần Thơ hỗ trợ khi liên hệ trước.',
      specialNote: 'Nằm gần bến Ninh Kiều và Bảo tàng TP. Cần Thơ, rất dễ kết hợp tham quan trong buổi sáng.',
    },
  },
  {
    id: 'chien-khu-rung-sac',
    name: 'Chiến khu Rừng Sác — Cần Giờ',
    location: 'Huyện Cần Giờ, TP. Hồ Chí Minh',
    country: 'Việt Nam',
    vietnamZone: 'south',
    vietnamZoneLabel: 'Miền Nam',
    era: 'reunification-war',
    coordinates: { lat: 10.4227, lng: 106.8902 },
    category: 'war',
    categoryLabel: 'Di Tích Chiến Tranh',
    period: '1966 – 1975',
    imageUrl: '/assets/real/rung_sac.jpg',
    imageCaption: 'Dòng sông Lòng Tàu uốn lượn giữa rừng ngập mặn Rừng Sác xanh ngát tại Cần Giờ.',
    summary:
      'Căn cứ rừng ngập mặn hiểm trở án ngữ cửa ngõ sông Lòng Tàu dẫn vào Sài Gòn—nơi lưu dấu cuộc sống gian khổ và tinh thần chiến đấu của Đoàn 10 Đặc công Rừng Sác.',
    historicalStory: [
      'Từ năm 1966 đến 1975, giữa hàng chục nghìn héc-ta rừng đước sình lầy bị chất độc hóa học hủy diệt gần như trơ trụi, chiến sĩ Đặc công Rừng Sác đã bám trụ ngày đêm dưới tán cây, ăn cá sấu, chắt từng giọt nước ngọt trong thân cây để làm nên những trận đánh huyền thoại trên dòng sông Lòng Tàu.',
      'Sau hơn 40 năm trồng rừng phục hồi, Rừng Sác nay đã xanh trở lại thành Khu dự trữ sinh quyển thế giới của UNESCO. Bên trong khu căn cứ vẫn phục dựng nhà ở, hầm bếp Hoàng Cầm, trạm quân y và tượng đài tưởng niệm các liệt sĩ Đặc công.',
    ],
    historicalReflection:
      'Hồi sinh kỳ diệu của màu xanh rừng đước Cần Giờ là minh chứng rõ nét nhất cho sức sống mãnh liệt sau những vết thương chiến tranh.',
    highlights: [
      {
        title: 'Nhà truyền thống & Phục dựng căn cứ Đoàn 10',
        detail:
          'Gồm nhà chỉ huy, hầm trú ẩn, bếp Hoàng Cầm nổi trên sàn gỗ giữa rừng ngập mặn.',
      },
      {
        title: 'Đài tưởng niệm Liệt sĩ Rừng Sác',
        detail:
          'Khắc ghi tên tuổi hàng trăm chiến sĩ đã vĩnh viễn hòa vào rừng đước sông Lòng Tàu.',
      },
      {
        title: 'Tuyến đi bộ xuyên rừng đước hồi sinh',
        detail:
          'Cảm nhận thực tế địa hình sình lầy và sự hồi sinh của hệ sinh thái ngập mặn.',
      },
    ],
    practicalInfo: {
      address: 'Đường Rừng Sác, xã Long Hòa, huyện Cần Giờ, TP. Hồ Chí Minh',
      openingHours: '07:00 – 17:00 hằng ngày',
      ticketPrice: '35.000 VNĐ / người lớn (chưa gồm vé canô/xe điện nếu sử dụng)',
      idealDuration: '2 – 3 tiếng',
    },
    guidelines: {
      dressCode: 'Giày dễ đi, áo quần thoáng mát, nên mang thuốc xịt muỗi và mũ nón.',
      photography: 'Được phép chụp ảnh thiên nhiên và khu phục dựng; giữ gìn vệ sinh rừng.',
      guideService: 'Có hướng dẫn viên đi cùng canô hoặc tại cổng khu căn cứ.',
      specialNote: 'Rừng có đàn khỉ tự nhiên sống tự do, không tự ý cho khỉ ăn và cẩn thận tư trang nhỏ.',
    },
  },
  {
    id: 'phu-rieng-do',
    name: 'Khu di tích Quốc gia Phú Riềng Đỏ',
    location: 'Huyện Đồng Phú, Bình Phước',
    country: 'Việt Nam',
    vietnamZone: 'south',
    vietnamZoneLabel: 'Miền Nam',
    era: 'foundation-colonial',
    coordinates: { lat: 11.5317, lng: 106.9235 },
    category: 'memorial',
    categoryLabel: 'Không Gian Tưởng Niệm',
    period: '1929 – 1930 · Xếp hạng 1999',
    imageUrl: '/assets/real/phu_rieng_do.jpg',
    imageCaption: 'Tượng đài Phú Riềng Đỏ vươn cao giữa cánh rừng cao su xã Thuận Phú, huyện Đồng Phú, Bình Phước.',
    summary:
      'Địa chỉ đỏ tại vùng đất đỏ miền Đông ghi dấu thân phận cực nhọc của phu cao su thời Pháp thuộc và cuộc bãi công lịch sử hơn 5.000 công nhân đầu năm 1930.',
    historicalStory: [
      'Đầu thế kỷ XX, các đồn điền cao su như Phú Riềng được gọi là "địa ngục trần gian" của người phu cạo mủ—nơi bệnh sốt rét rừng, roi vọt và sự bóc lột tàn bạo cướp đi sinh mạng của hàng nghìn lao động nghèo từ khắp miền đất nước.',
      'Đêm 28/10/1929, Chi bộ cộng sản đầu tiên vùng đồn điền cao su được thành lập tại rừng suối Đá làng 3, mở đường cho cuộc bãi công vang dội của hơn 5.000 công nhân từ ngày 30/1 đến 6/2/1930. Khu di tích được công nhận cấp quốc gia năm 1999 và trùng tu khang trang năm 2019.',
    ],
    historicalReflection:
      'Mỗi giọt nhựa trắng giữa rừng cao su hôm nay còn thấm đượm mồ hôi và ước mơ sống công bằng của hàng nghìn người phu năm xưa.',
    highlights: [
      {
        title: 'Tượng đài Phú Riềng Đỏ cao 10 m',
        detail:
          'Nằm giữa không gian rừng cao su yên bình bên dòng suối Đá lịch sử.',
      },
      {
        title: 'Phù điêu lịch sử phong trào công nhân 1930',
        detail:
          'Tái hiện tinh thần đoàn kết đấu tranh giành quyền sống của người lao động đồn điền.',
      },
      {
        title: 'Khu tưởng niệm bên rừng cao su Thuận Phú',
        detail:
          'Không gian về nguồn tĩnh lặng của công nhân ngành cao su và thế hệ trẻ miền Đông.',
      },
    ],
    practicalInfo: {
      address: 'Khu vực rừng suối Đá (làng 3 cũ), xã Thuận Phú, huyện Đồng Phú, tỉnh Bình Phước',
      openingHours: 'Mở cửa tự do ban ngày',
      ticketPrice: 'Miễn phí tham quan, dâng hương',
      idealDuration: '45 phút – 1 tiếng',
    },
    guidelines: {
      dressCode: 'Trang phục gọn gàng, lịch sự khi viếng đài tưởng niệm.',
      photography: 'Giữ gìn không gian trang nghiêm và vệ sinh quanh khuôn viên tượng đài.',
      guideService: 'Liên hệ Ban Quản lý di tích hoặc Công đoàn Cao su Đồng Phú nếu đi theo đoàn lớn.',
      specialNote: 'Cách trung tâm TP. Đồng Xoài khoảng 15 km đường bộ khá thuận lợi.',
    },
  },
];

export const ETHICAL_PRINCIPLES: EthicalPrinciple[] = [
  {
    number: '01',
    title: 'Trang phục lịch sự, kín đáo',
    summary: 'Sự chỉn chu bề ngoài là biểu hiện đầu tiên của lòng tôn trọng.',
    detail:
      'Ưu tiên trang phục màu trầm hoặc trung tính, áo có tay, quần/váy dài qua gối và giày dép kín mũi khi bước vào không gian tưởng niệm, đền đài hay phòng giam.',
  },
  {
    number: '02',
    title: 'Giữ trật tự và sự tôn nghiêm',
    summary: 'Để không gian tĩnh lặng lên tiếng thay cho những ồn ào thường nhật.',
    detail:
      'Chuyển điện thoại về chế độ im lặng, nói chuyện đủ nghe, tuyệt đối không cười đùa, ăn uống hay xả rác trong khuôn viên di tích và khu vực đài tưởng niệm.',
  },
  {
    number: '03',
    title: 'Xin phép trước khi ghi hình',
    summary: 'Không phải khoảnh khắc nào cũng phù hợp cho ống kính máy ảnh.',
    detail:
      'Tuân thủ biển cấm chụp ảnh tại các phòng trưng bày nhạy cảm, tắt đèn flash, và tránh tuyệt đối việc tạo dáng phản cảm hoặc chụp ảnh selfie thiếu nghiêm túc bên bia tưởng niệm.',
  },
  {
    number: '04',
    title: 'Tìm hiểu bối cảnh lịch sử',
    summary: 'Chuyến đi chỉ thực sự trọn vẹn khi ta hiểu câu chuyện đằng sau hiện vật.',
    detail:
      'Dành thời gian đọc trước tư liệu, lắng nghe thuyết minh viên hoặc sử dụng Audio Guide để tiếp cận lịch sử với tâm thế khách quan, thấu cảm và nhân văn.',
  },
];

export const TRIBUTE_PROMPTS: string[] = [
  'Cảm xúc lớn nhất khi bước ra khỏi di tích là…',
  'Sau chuyến đi, tôi đã chủ động tìm đọc thêm về…',
  'Điều khiến tôi day dứt và muốn tìm hiểu sâu hơn là…',
];

export const SEED_TRIBUTES: MemorialTribute[] = [];
