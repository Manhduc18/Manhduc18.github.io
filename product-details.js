const ChiTietSP = (() => {
  const profiles = {
    cotton: ['Giặt', 'Lộn trái, giặt nhẹ ở 30 °C với nước giặt dịu. Không ngâm lâu hoặc dùng chất tẩy mạnh.', 'Phơi', 'Giũ nhẹ và phơi nơi thoáng, tránh nắng gắt để giữ màu.', 'Ủi', 'Ủi mặt trái ở mức thấp, khoảng 110 °C nếu nhãn cho phép. Tránh ấn lâu trên phần bo.'],
    print: ['Giặt', 'Lộn trái, giặt nhẹ ở 30 °C với đồ cùng tông. Không chà trực tiếp lên hình in hoặc hình thêu, không dùng chất tẩy mạnh.', 'Phơi', 'Phơi mặt trái nơi thoáng. Tránh máy sấy nóng để giảm nứt hình in hoặc co đường thêu.', 'Ủi', 'Ủi mặt trái ở mức thấp, khoảng 110 °C nếu nhãn cho phép. Không đặt bàn ủi trực tiếp lên hình in hoặc logo.'],
    polo: ['Giặt', 'Cài cúc, lộn trái và giặt nhẹ ở 30 °C. Không dùng chất tẩy mạnh hoặc vắt xoắn phần cổ.', 'Phơi', 'Vuốt phẳng cổ và nẹp cúc khi còn ẩm, phơi nơi râm thoáng.', 'Ủi', 'Nếu cần, ủi mặt trái khoảng 110 °C theo nhãn. Tránh ủi trực tiếp lên cúc và phần bo.'],
    shirt: ['Giặt', 'Tháo cúc, lộn trái và giặt nhẹ ở 30 °C. Dùng nước giặt dịu, tránh chất tẩy mạnh ở cổ và tay áo.', 'Phơi', 'Treo trên móc bản rộng, vuốt nẹp và đường may trước khi phơi.', 'Ủi', 'Bắt đầu khoảng 110 °C ở mặt trái. Với cotton hoặc linen, chỉ tăng đến 150 °C nếu nhãn cho phép. Tránh ủi trực tiếp lên cúc.'],
    knit: ['Giặt', 'Ưu tiên giặt tay bằng nước mát hoặc chế độ len nếu nhãn cho phép. Không dùng chất tẩy mạnh, không vắt xoắn.', 'Phơi', 'Ép bớt nước bằng khăn rồi trải phẳng cho khô để áo không bị kéo dài.', 'Ủi', 'Ưu tiên làm phẳng khi còn ẩm. Chỉ ủi nhẹ qua khăn ở khoảng 110 °C nếu nhãn cho phép.'],
    denim: ['Giặt', 'Cài cúc, kéo khóa rồi lộn trái. Giặt riêng lần đầu, dùng nước mát và nước giặt dịu. Tránh ngâm lâu và chất tẩy mạnh.', 'Phơi', 'Phơi mặt trái nơi râm thoáng. Tránh sấy nóng, nhất là denim co giãn.', 'Ủi', 'Dùng mức thấp khoảng 110 °C nếu nhãn cho phép. Ủi mặt trái, tránh khóa kéo và mảng wash.'],
    trousers: ['Giặt', 'Xem nhãn trước khi giặt. Nếu được phép, lộn trái, giặt nhẹ bằng nước mát và tránh chất tẩy mạnh.', 'Phơi', 'Treo đúng nếp hoặc trải phẳng. Không vắt xoắn và tránh sấy nóng.', 'Ủi', 'Ủi qua khăn mỏng ở mức thấp, khoảng 110 °C nếu nhãn cho phép, để tránh làm bóng mặt vải.'],
    sport: ['Vệ sinh', 'Tháo dây và lót nếu tháo được. Chải bụi bằng bàn chải mềm rồi lau thân bằng khăn ẩm với xà phòng dịu.', 'Làm khô', 'Hong ở nhiệt độ phòng. Tránh ngâm, máy giặt, máy sấy và nguồn nhiệt trực tiếp.', 'Cất giữ', 'Chỉ cất khi thân và lót đã khô. Dùng chổi riêng cho đế để tránh đưa bùn lên mặt vải.'],
    canvas: ['Vệ sinh', 'Chải bụi khô rồi chấm vết bẩn bằng khăn ẩm với xà phòng dịu. Thử trước ở vị trí khuất.', 'Làm khô', 'Thấm nước bằng khăn sạch và hong nơi thoáng. Tránh ngâm cả đôi và dùng chất tẩy mạnh.', 'Cất giữ', 'Đợi khô hoàn toàn trước khi cất, tránh hộp kín khi giày còn ẩm.'],
    suede: ['Vệ sinh', 'Đợi giày khô, sau đó chải nhẹ cùng chiều bằng bàn chải da lộn. Dùng gôm chuyên dụng cho vết nhỏ.', 'Làm khô', 'Nếu bị ướt, thấm nhẹ, nhét giấy sạch giữ dáng và hong ở nhiệt độ phòng.', 'Cất giữ', 'Giữ ở nơi khô thoáng. Tránh ngâm nước, xà phòng mạnh hoặc xi dành cho da trơn.'],
    leather: ['Vệ sinh', 'Lau bụi bằng khăn mềm. Dùng sản phẩm dưỡng hoặc xi phù hợp loại da, thử trước ở góc khuất.', 'Làm khô', 'Nếu bị mưa, thấm bằng khăn khô và hong tự nhiên. Tránh ngâm nước, phơi nắng gắt và máy sấy.', 'Cất giữ', 'Dùng cây giữ dáng hoặc giấy sạch. Cất ở nơi thoáng, tránh túi nhựa kín.'],
    belt: ['Vệ sinh', 'Lau dây bằng khăn mềm hơi ẩm, rồi lau khô khóa và mặt da. Tránh cồn, dung môi và chất tẩy mạnh.', 'Làm khô', 'Hong tự nhiên nếu bị ẩm. Tránh máy sấy hoặc ánh nắng trực tiếp.', 'Cất giữ', 'Treo thẳng hoặc cuộn lỏng. Tránh gập mạnh. Với dây bện, dùng bàn chải mềm để lấy bụi ở các khe.']
  };
  const styleByType = {
    'Áo polo':'Dễ phối với quần âu và loafer khi đi làm, hoặc jeans và sneaker khi đi chơi.',
    'Áo thun':'Mặc riêng với jeans hoặc khoác sơ mi bên ngoài. Có thể sơ vin nhẹ nếu muốn gọn phần eo.',
    'Áo ba lỗ':'Mặc riêng khi trời nóng, hoặc làm lớp lót dưới sơ mi và áo khoác mỏng.',
    'Áo sơ mi':'Thử phối với quần âu và thắt lưng khi cần chỉnh tề, hoặc mở cúc cổ khi mặc với jeans.',
    'Áo khoác & áo len':'Mặc ngoài áo thun hoặc sơ mi mỏng. Chừa khoảng cử động ở vai nếu định mặc nhiều lớp.',
    'Quần jeans':'Phối cùng áo thun và sneaker thường ngày. Có thể đổi sang polo và giày da cho buổi hẹn.',
    'Quần âu':'Dễ phối với sơ mi hoặc polo. Chọn thắt lưng phù hợp chiều rộng đỉa quần.',
    'Giày da':'Phối với quần âu hoặc jeans tối màu. Nên đo chân khi mang loại tất thường dùng.',
    'Sneaker':'Hợp với jeans ống đứng hoặc quần âu dáng thoải mái. Nên đo cả hai chân khi chọn size.',
    'Giày thể thao':'Phối với đồ mặc hằng ngày hoặc đồ tập nhẹ. Đo chân với tất tập bạn thường mang.',
    'Thắt lưng da':'Đo vòng eo qua vị trí thường đeo, hoặc so với khoảng cách từ khóa tới lỗ quen dùng của dây cũ.'
  };
  const fitNotes = {
    'Ôm':'Thân áo ôm sát hơn ở ngực và eo. Nếu muốn có khoảng cử động hoặc mặc lót dày, hãy so số đo với size trên.',
    Slim:'Dáng thuôn và gọn hơn ở thân hoặc ống. So thêm số đo vai, ngực, eo hoặc đùi với trang phục đang mặc vừa.',
    Regular:'Dáng vừa, có độ dư vừa phải. So bảng size với một sản phẩm đang mặc thoải mái.',
    Straight:'Ống đi thẳng xuống gấu, ít thuôn. Kiểm tra cả cạp và chiều dài ống trước khi chọn.',
    Relaxed:'Dáng rộng hơn ở thân hoặc đùi. Ưu tiên số đo vai hoặc vòng eo khi chọn.',
    Oversize:'Vai rơi và thân rộng là chủ ý thiết kế. Chọn bằng số đo và độ rộng bạn muốn mặc.'
  };
  function care(p, selectedColor) {
    const material = p.tp.find(([name]) => name === 'Chất liệu')?.[1] || '';
    const type = p.loai;
    const name = p.ten.toLowerCase();
    let profile = 'cotton';
    if (type === 'Thắt lưng da') profile = 'belt';
    else if (/da lộn/i.test(material)) profile = 'suede';
    else if (type === 'Giày da' || (type === 'Sneaker' && /da/i.test(material))) profile = 'leather';
    else if (type === 'Giày thể thao') profile = 'sport';
    else if (type === 'Sneaker') profile = 'canvas';
    else if (type === 'Quần jeans' || /denim/i.test(material)) profile = 'denim';
    else if (type === 'Quần âu') profile = 'trousers';
    else if (/áo len|cardigan|dệt kim/i.test(name)) profile = 'knit';
    else if (type === 'Áo polo') profile = 'polo';
    else if (type === 'Áo sơ mi') profile = 'shirt';
    else if (/logo|phi hành gia|hình in/.test(name)) profile = 'print';
    const rows = [];
    const parts = profiles[profile];
    for (let i = 0; i < parts.length; i += 2) rows.push([parts[i], parts[i + 1]]);
    const color = selectedColor || p.mau || p.tp.find(([label]) => label === 'Màu sắc')?.[1] || '';
    if (['cotton','shirt','polo','print','knit'].includes(profile)) {
      const white = /^trắng($| ngà)/i.test(color);
      const striped = /sọc|viền/i.test(name);
      rows.unshift(['Phân loại', white && !striped ? 'Giặt cùng đồ trắng, tránh giặt chung đồ màu để hạn chế lem màu.' :
        striped ? 'Giặt riêng lần đầu vì có vải sáng phối với màu đậm. Những lần sau, giặt với đồ cùng tông.' :
        'Giặt với đồ cùng tông màu. Với màu đậm, ưu tiên giặt riêng lần đầu.']);
    }
    return rows;
  }

  const fiberComposition = {
    7: '95% cotton, 5% elastane', 8: '90% polyester, 10% elastane',
    9: '80% cotton, 20% polyester', 10: '60% cotton, 40% acrylic',
    11: '100% polyester', 12: '55% linen, 45% cotton',
    13: '65% polyester, 32% viscose, 3% elastane', 14: '97% cotton, 3% elastane',
    23: '95% cotton, 5% elastane', 24: '100% cotton', 25: '100% cotton', 26: '100% cotton',
    27: '98% cotton, 2% elastane', 28: '97% cotton, 3% elastane', 29: '100% cotton',
    30: '65% polyester, 32% viscose, 3% elastane', 31: '70% cotton, 30% polyester',
    32: '100% cotton', 33: '95% cotton, 5% elastane', 34: '92% polyester, 8% elastane',
    35: '100% cotton', 36: '55% linen, 45% cotton', 37: '65% cotton, 35% acrylic',
    38: '100% cotton', 39: '70% polyester, 27% viscose, 3% elastane',
    47: '100% cotton', 48: '100% cotton', 49: '98% cotton, 2% elastane',
    50: '70% cotton, 30% polyester', 51: '65% polyester, 32% viscose, 3% elastane'
  };
  const shoeSizes = [
    ['39','6.5','24,1'], ['40','7','24,6'], ['41','8','25,4'], ['42','8.5','25,9'],
    ['42.5','9','26,2'], ['43','9.5','26,7'], ['44','10','27,1'], ['44.5','10.5','27,5'],
    ['45','11','27,9'], ['46','12','28,7']
  ];
  const exampleStock = {
    1: [4,10,35,0,48,72,112,23,67,132,56,19],
    17: [0,0,0,0,0,10,35,48,72,0]
  };
  // Fixed sample stock for each SKU. A refresh must never generate a different count.
  function initialStock(product, size, color) {
    const sizes = product.sz;
    const colors = product.bienThe || [undefined];
    const sizeIndex = sizes.indexOf(size);
    const colorIndex = colors.indexOf(color);
    if (sizeIndex < 0 || colorIndex < 0) return 0;
    const index = colorIndex * sizes.length + sizeIndex;
    const example = exampleStock[product.id]?.[index];
    if (example !== undefined) return example;
    if (product.id !== 17 && sizeIndex === (product.id + colorIndex * 3) % sizes.length) return 0;
    return 1 + (product.id * 53 + index * 37) % 200;
  }
  return { care, styleByType, fitNotes, initialStock, fiberComposition, shoeSizes };
})();
