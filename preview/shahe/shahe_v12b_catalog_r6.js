window.SHAHE_CATALOG = {
  // 27 件真实可穿戴物品（0–7 顺序与原测试接口完全一致，8–26 为全量可穿戴上衣与裤子）
  ITEMS: [
    { index: 0,  key: 'hoodie',         slot: 'top',     name: '帽衫' },
    { index: 1,  key: 'jeans',          slot: 'bottom',  name: '牛仔裤' },
    { index: 2,  key: 'cap',            slot: 'hat',     name: '棒球帽' },
    { index: 3,  key: 'glasses',        slot: 'glasses', name: '圆框眼镜' },
    { index: 4,  key: 'sneakers',       slot: 'shoes',   name: '运动鞋' },
    { index: 5,  key: 'trench',         slot: 'top',     name: '风衣' },
    { index: 6,  key: 'scarf',          slot: 'scarf',   name: '针织围巾' },
    { index: 7,  key: 'hair',           slot: 'hair',    name: '短发' },
    { index: 8,  key: 'top_tee',        slot: 'top',     name: 'T恤' },
    { index: 9,  key: 'top_shirt',      slot: 'top',     name: '衬衫' },
    { index: 10, key: 'top_sweater',    slot: 'top',     name: '毛衣' },
    { index: 11, key: 'top_jacket',     slot: 'top',     name: '夹克' },
    { index: 12, key: 'top_puffer',     slot: 'top',     name: '羽绒服' },
    { index: 13, key: 'top_blazer',     slot: 'top',     name: '西装外套' },
    { index: 14, key: 'top_cardigan',   slot: 'top',     name: '开衫' },
    { index: 15, key: 'top_crew',       slot: 'top',     name: '圆领卫衣' },
    { index: 16, key: 'top_vest',       slot: 'top',     name: '马甲' },
    { index: 17, key: 'pants_cargo',    slot: 'bottom',  name: '工装裤' },
    { index: 18, key: 'pants_sweat',    slot: 'bottom',  name: '运动裤' },
    { index: 19, key: 'pants_wide',     slot: 'bottom',  name: '阔腿裤' },
    { index: 20, key: 'pants_shorts',   slot: 'bottom',  name: '短裤' },
    { index: 21, key: 'pants_chinos',   slot: 'bottom',  name: '休闲裤' },
    { index: 22, key: 'pants_jogger',   slot: 'bottom',  name: '束脚裤' },
    { index: 23, key: 'pants_overalls', slot: 'bottom',  name: '背带裤' },
    { index: 24, key: 'pants_suit',     slot: 'bottom',  name: '西裤' },
    { index: 25, key: 'pants_flare',    slot: 'bottom',  name: '喇叭裤' },
    { index: 26, key: 'pants_cord',     slot: 'bottom',  name: '灯芯绒裤' }
  ],

  // 8 个类别目录（上衣 12 格全可穿、裤子 12 格全可穿，其余页保持 r5）
  TAB_GROUPS: [
    // 0: 身体
    [
      {
        groupKey: 'body_type',
        title: '体型',
        cards: [
          { id: 'body_std',    label: '标准', thumb: 'thumb_body_std' },
          { id: 'body_slim',   label: '偏瘦', thumb: 'thumb_body_slim' },
          { id: 'body_strong', label: '壮实', thumb: 'thumb_body_strong' }
        ]
      }
    ],
    // 1: 头部（发型 + 帽子）
    [
      {
        groupKey: 'hair',
        title: '发型',
        compact: true,
        cards: [
          { id: 'hair_none',     label: '无',   action: 'clearSlot', slot: 'hair' },
          { id: 'hair_short',    label: '短发', thumb: 'thumb_hair', itemIndex: 7 },
          { id: 'hair_long',     label: '长发', thumb: 'thumb_hair_long' },
          { id: 'hair_curly',    label: '卷发', thumb: 'thumb_hair_curly' },
          { id: 'hair_ponytail', label: '马尾', thumb: 'thumb_hair_ponytail' }
        ]
      },
      {
        groupKey: 'hat',
        title: '帽子',
        compact: true,
        cards: [
          { id: 'hat_none',   label: '无',     action: 'clearSlot', slot: 'hat' },
          { id: 'hat_cap',    label: '棒球帽', thumb: 'thumb_cap', itemIndex: 2 },
          { id: 'hat_beanie', label: '毛线帽', thumb: 'thumb_hat_beanie' },
          { id: 'hat_bucket', label: '渔夫帽', thumb: 'thumb_hat_bucket' }
        ]
      }
    ],
    // 2: 眼睛（眼型 + 眼镜）
    [
      {
        groupKey: 'eye_shape',
        title: '眼型',
        compact: true,
        cards: [
          { id: 'eyes_round',  label: '圆眼', thumb: 'thumb_eyes_round' },
          { id: 'eyes_almond', label: '杏眼', thumb: 'thumb_eyes_almond' },
          { id: 'eyes_sleepy', label: '困倦', thumb: 'thumb_eyes_sleepy' },
          { id: 'eyes_bright', label: '明亮', thumb: 'thumb_eyes_bright' }
        ]
      },
      {
        groupKey: 'glasses',
        title: '眼镜',
        compact: true,
        cards: [
          { id: 'glasses_none',   label: '无',       action: 'clearSlot', slot: 'glasses' },
          { id: 'glasses_round',  label: '圆框眼镜', thumb: 'thumb_glasses', itemIndex: 3 },
          { id: 'glasses_square', label: '方框眼镜', thumb: 'thumb_glasses_square' },
          { id: 'glasses_sun',    label: '墨镜',     thumb: 'thumb_glasses_sun' }
        ]
      }
    ],
    // 3: 上衣（12 格全可穿）
    [
      {
        groupKey: 'top',
        title: '上衣',
        dense: true,
        cards: [
          { id: 'top_none',     label: '无',       action: 'clearSlot', slot: 'top' },
          { id: 'top_hoodie',   label: '帽衫',     thumb: 'thumb_hoodie',       itemIndex: 0 },
          { id: 'top_trench',   label: '风衣',     thumb: 'thumb_trench',       itemIndex: 5 },
          { id: 'top_tee',      label: 'T恤',      thumb: 'thumb_top_tee',      itemIndex: 8 },
          { id: 'top_shirt',    label: '衬衫',     thumb: 'thumb_top_shirt',    itemIndex: 9 },
          { id: 'top_sweater',  label: '毛衣',     thumb: 'thumb_top_sweater',  itemIndex: 10 },
          { id: 'top_jacket',   label: '夹克',     thumb: 'thumb_top_jacket',   itemIndex: 11 },
          { id: 'top_puffer',   label: '羽绒服',   thumb: 'thumb_top_puffer',   itemIndex: 12 },
          { id: 'top_blazer',   label: '西装外套', thumb: 'thumb_top_blazer',   itemIndex: 13 },
          { id: 'top_cardigan', label: '开衫',     thumb: 'thumb_top_cardigan', itemIndex: 14 },
          { id: 'top_crew',     label: '圆领卫衣', thumb: 'thumb_top_crew',     itemIndex: 15 },
          { id: 'top_vest',     label: '马甲',     thumb: 'thumb_top_vest',     itemIndex: 16 }
        ]
      }
    ],
    // 4: 裤子（12 格全可穿，3×4 排满）
    [
      {
        groupKey: 'bottom',
        title: '裤子',
        dense: true,
        cards: [
          { id: 'pants_none',     label: '无',       action: 'clearSlot', slot: 'bottom' },
          { id: 'pants_jeans',    label: '牛仔裤',   thumb: 'thumb_jeans',          itemIndex: 1 },
          { id: 'pants_cargo',    label: '工装裤',   thumb: 'thumb_pants_cargo',    itemIndex: 17 },
          { id: 'pants_sweat',    label: '运动裤',   thumb: 'thumb_pants_sweat',    itemIndex: 18 },
          { id: 'pants_wide',     label: '阔腿裤',   thumb: 'thumb_pants_wide',     itemIndex: 19 },
          { id: 'pants_shorts',   label: '短裤',     thumb: 'thumb_pants_shorts',   itemIndex: 20 },
          { id: 'pants_chinos',   label: '休闲裤',   thumb: 'thumb_pants_chinos',   itemIndex: 21 },
          { id: 'pants_jogger',   label: '束脚裤',   thumb: 'thumb_pants_jogger',   itemIndex: 22 },
          { id: 'pants_overalls', label: '背带裤',   thumb: 'thumb_pants_overalls', itemIndex: 23 },
          { id: 'pants_suit',     label: '西裤',     thumb: 'thumb_pants_suit',     itemIndex: 24 },
          { id: 'pants_flare',    label: '喇叭裤',   thumb: 'thumb_pants_flare',    itemIndex: 25 },
          { id: 'pants_cord',     label: '灯芯绒裤', thumb: 'thumb_pants_cord',     itemIndex: 26 }
        ]
      }
    ],
    // 5: 鞋
    [
      {
        groupKey: 'shoes',
        title: '鞋',
        cards: [
          { id: 'shoes_none',     label: '无',     action: 'clearSlot', slot: 'shoes' },
          { id: 'shoes_sneakers', label: '运动鞋', thumb: 'thumb_sneakers', itemIndex: 4 },
          { id: 'shoes_boots',    label: '短靴',   thumb: 'thumb_shoes_boots' },
          { id: 'shoes_loafers',  label: '乐福鞋', thumb: 'thumb_shoes_loafers' }
        ]
      }
    ],
    // 6: 配饰
    [
      {
        groupKey: 'scarf',
        title: '配饰',
        cards: [
          { id: 'acc_none',     label: '无',       action: 'clearSlot', slot: 'scarf' },
          { id: 'acc_scarf',    label: '针织围巾', thumb: 'thumb_scarf', itemIndex: 6 },
          { id: 'acc_watch',    label: '手表',     thumb: 'thumb_acc_watch' },
          { id: 'acc_necklace', label: '项链',     thumb: 'thumb_acc_necklace' },
          { id: 'acc_bag',      label: '托特包',   thumb: 'thumb_acc_bag' }
        ]
      }
    ],
    // 7: 颜色（大圆色点 + 颜色名）
    [
      {
        groupKey: 'color',
        title: '主题色板',
        isColorGroup: true,
        cards: [
          { id: 'col_pink',     label: '桃粉',     isColor: true, color: '#F28CA6', swA: '#F8B0C2', swB: '#E86C8F' },
          { id: 'col_rose',     label: '玫红',     isColor: true, color: '#D94F78', swA: '#EC6A90', swB: '#C23D66' },
          { id: 'col_blush',    label: '浅樱',     isColor: true, color: '#FBD0DC', swA: '#FDE6ED', swB: '#F2B5C7' },
          { id: 'col_teal',     label: '青绿',     isColor: true, color: '#3FB5AE', swA: '#7ADBD5', swB: '#2A8F89' },
          { id: 'col_slate',    label: '石板蓝',   isColor: true, color: '#5B7C99', swA: '#7E9FBD', swB: '#466480' },
          { id: 'col_ink',      label: '深墨',     isColor: true, color: '#2B2A36', swA: '#545168', swB: '#23222E' },
          { id: 'col_rainbow',  label: '彩虹',     isColor: true, color: 'rainbow',  special: 'rainbow' },
          { id: 'col_gradient', label: '粉青渐层', isColor: true, color: 'gradient', special: 'gradient' }
        ]
      }
    ]
  ]
};
