window.PHONICS_BANK = {
  short_o: {
    label: "Short O (o)",
    hasLevel: false,
    words: [
      { word: "hop", sound: "o", hint: "h_p", emoji: "🐇" },
      { word: "rob", sound: "o", hint: "r_b", emoji: "🥷" },
      { word: "cod", sound: "o", hint: "c_d", emoji: "🐟" },
      { word: "pop", sound: "o", hint: "p_p", emoji: "🍿" },
      { word: "not", sound: "o", hint: "n_t", emoji: "🚫" },
      { word: "mom", sound: "o", hint: "m_m", emoji: "👩" }
    ]
  },
  short_u: {
    label: "Short U (u)",
    hasLevel: false,
    words: [
      { word: "hug", sound: "u", hint: "h_g", emoji: "🤗" },
      { word: "duck", sound: "u", hint: "d_ck", emoji: "🦆" },
      { word: "tub", sound: "u", hint: "t_b", emoji: "🛁" },
      { word: "gum", sound: "u", hint: "g_m", emoji: "🍬" },
      { word: "cub", sound: "u", hint: "c_b", emoji: "🐻" },
      { word: "cut", sound: "u", hint: "c_t", emoji: "✂️" }
    ]
  },
  long_o: {
    label: "Long O",
    hasLevel: true,
    levels: {
      easy: [
        { word: "bone", sound: "o_e", hint: "b_n_", emoji: "🦴" },
        { word: "cone", sound: "o_e", hint: "c_n_", emoji: "🍦" },
        { word: "robe", sound: "o_e", hint: "r_b_", emoji: "👘" },
        { word: "code", sound: "o_e", hint: "c_d_", emoji: "💻" },
        { word: "joke", sound: "o_e", hint: "j_k_", emoji: "😂" },
        { word: "hope", sound: "o_e", hint: "h_p_", emoji: "🌟" }
      ],
      hard: [
        // 進階：oa / ow 組合（可自由新增）
        { word: "boat", sound: "oa", hint: "b__t", emoji: "⛵" },
        { word: "coat", sound: "oa", hint: "c__t", emoji: "🧥" },
        { word: "road", sound: "oa", hint: "r__d", emoji: "🛣️" },
        { word: "snow", sound: "ow", hint: "sn__", emoji: "❄️" }
      ]
    }
  },
  long_u: {
    label: "Long U",
    hasLevel: true,
    levels: {
      easy: [
        { word: "tube", sound: "u_e", hint: "t_b_", emoji: "🧪" },
        { word: "mute", sound: "u_e", hint: "m_t_", emoji: "🔇" },
        { word: "cute", sound: "u_e", hint: "c_t_", emoji: "🥰" },
        { word: "puke", sound: "u_e", hint: "p_k_", emoji: "🤮" },
        { word: "mule", sound: "u_e", hint: "m_l_", emoji: "🫏" },
        { word: "tune", sound: "u_e", hint: "t_n_", emoji: "🎵" },
        { word: "cube", sound: "u_e", hint: "c_b_", emoji: "🧊" }
      ],
      hard: [
        // 進階：ue / ew 組合（可自由新增）
        { word: "blue", sound: "ue", hint: "bl__", emoji: "🔵" },
        { word: "glue", sound: "ue", hint: "gl__", emoji: "🧴" },
        { word: "true", sound: "ue", hint: "tr__", emoji: "✔️" }
      ]
    }
  }
};
