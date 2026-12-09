/* 沙河造人台 v13 r9y — 下装与基础配饰 3D 模块（配套 ./shahe_v13_garments3d_a_r10o.js；修复牛仔裤与帽衫下摆交界处露肤粉红贴片与共面细竖线，深色腰扣贴合裤腰，其余贴合表、其它裤子、背带裤与配饰不变） */
import { buildTopGarments, createGarmentCore } from "./shahe_v13_garments3d_a_r10o.js";

const OVERALLS_SURF = {
  Y: [0.36, 0.32, 0.28, 0.24, 0.2, 0.16, 0.12, 0.08, 0.04, 0, -0.04, -0.08, -0.12, -0.16, -0.2, -0.24],
  Z: [-0.26, -0.22, -0.18, -0.14, -0.1, -0.06, -0.02, 0.02, 0.06, 0.1, 0.14, 0.18, 0.22, 0.26],
  R: {
    hoodie: {
      x0: { F: [0.141, 0.156, 0.16, 0.174, 0.184, 0.189, 0.187, 0.185, 0.184, 0.184, 0.185, 0.185, 0.185, 0.185, 0.208, 0.208], B: [-0.202, -0.237, -0.268, -0.277, -0.249, -0.253, -0.184, -0.182, -0.18, -0.18, -0.179, -0.179, -0.179, -0.179, -0.18, -0.18] },
      "x0.105": { F: [0.103, 0.133, 0.151, 0.165, 0.176, 0.18, 0.178, 0.174, 0.172, 0.172, 0.172, 0.173, 0.173, 0.172, 0.208, 0.208], B: [-0.133, -0.209, -0.25, -0.261, -0.269, -0.236, -0.174, -0.17, -0.168, -0.167, -0.167, -0.167, -0.167, -0.167, -0.167, -0.167] },
      shoulderY: [0.244, 0.309, 0.35, 0.347, 0.376, 0.649, 0.709, 0.71, 0.653, 0.366, 0.306, 0.184, null, null]
    },
    trench: {
      x0: { F: [0.108, 0.146, 0.163, 0.177, 0.188, 0.193, 0.192, 0.19, 0.189, 0.187, 0.186, 0.184, 0.182, 0.204, 0.204, 0.187], B: [-0.112, -0.146, -0.163, -0.177, -0.187, -0.191, -0.19, -0.188, -0.187, -0.185, -0.184, -0.182, -0.18, -0.186, -0.186, -0.185] },
      "x0.105": { F: [0.049, 0.135, 0.194, 0.194, 0.194, 0.194, 0.183, 0.181, 0.178, 0.175, 0.173, 0.171, 0.169, 0.168, 0.171, 0.175], B: [-0.053, -0.136, -0.154, -0.168, -0.178, -0.182, -0.18, -0.177, -0.175, -0.173, -0.171, -0.169, -0.167, -0.166, -0.168, -0.172] },
      shoulderY: [null, null, 0.192, 0.312, 0.352, 0.649, 0.709, 0.71, 0.653, 0.352, 0.31, 0.318, -0.756, null]
    },
    top_tee: {
      x0: { F: [0.13, 0.14, 0.156, 0.169, 0.179, 0.182, 0.178, 0.174, 0.172, 0.171, 0.171, 0.17, 0.17, 0.17, 0.17, 0.17], B: [-0.13, -0.141, -0.156, -0.169, -0.177, -0.18, -0.176, -0.172, -0.17, -0.169, -0.169, -0.168, -0.168, -0.168, -0.168, -0.168] },
      "x0.105": { F: [0.086, 0.13, 0.147, 0.16, 0.17, 0.174, 0.169, 0.164, 0.16, 0.159, 0.159, 0.158, 0.158, 0.158, 0.158, 0.158], B: [-0.086, -0.131, -0.147, -0.16, -0.169, -0.171, -0.166, -0.161, -0.158, -0.157, -0.157, -0.156, -0.156, -0.156, -0.156, -0.156] },
      shoulderY: [null, null, null, 0.299, 0.351, 0.649, 0.709, 0.71, 0.653, 0.349, 0.299, null, null, null]
    },
    top_shirt: {
      x0: { F: [0.131, 0.142, 0.158, 0.185, 0.185, 0.185, 0.185, 0.185, 0.185, 0.185, 0.185, 0.185, 0.185, 0.185, 0.17, 0.171], B: [-0.131, -0.142, -0.158, -0.17, -0.179, -0.183, -0.179, -0.176, -0.173, -0.171, -0.17, -0.169, -0.169, -0.168, -0.168, -0.169] },
      "x0.105": { F: [0.088, 0.158, 0.158, 0.162, 0.172, 0.176, 0.173, 0.186, 0.186, 0.161, 0.16, 0.159, 0.158, 0.158, 0.158, 0.159], B: [-0.088, -0.132, -0.148, -0.162, -0.171, -0.173, -0.169, -0.165, -0.161, -0.159, -0.158, -0.157, -0.156, -0.156, -0.156, -0.157] },
      shoulderY: [null, null, null, 0.302, 0.352, 0.649, 0.709, 0.71, 0.653, 0.35, 0.327, 0.103, null, null]
    },
    top_sweater: {
      x0: { F: [0.144, 0.154, 0.163, 0.177, 0.188, 0.193, 0.202, 0.202, 0.189, 0.188, 0.187, 0.187, 0.187, 0.186, 0.186, 0.187], B: [-0.144, -0.154, -0.163, -0.177, -0.187, -0.191, -0.188, -0.188, -0.187, -0.186, -0.185, -0.184, -0.183, -0.182, -0.182, -0.183] },
      "x0.105": { F: [0.103, 0.135, 0.153, 0.168, 0.179, 0.184, 0.178, 0.197, 0.177, 0.176, 0.175, 0.175, 0.174, 0.174, 0.174, 0.174], B: [-0.103, -0.136, -0.154, -0.168, -0.178, -0.181, -0.176, -0.176, -0.175, -0.174, -0.173, -0.172, -0.171, -0.17, -0.17, -0.17] },
      shoulderY: [null, null, 0.192, 0.312, 0.38, 0.649, 0.709, 0.71, 0.653, 0.381, 0.31, 0.198, null, null]
    },
    top_jacket: {
      x0: { F: [0.142, 0.152, 0.162, 0.197, 0.197, 0.197, 0.197, 0.197, 0.197, 0.197, 0.197, 0.197, 0.197, 0.197, 0.197, 0.197], B: [-0.142, -0.152, -0.162, -0.175, -0.185, -0.189, -0.188, -0.186, -0.185, -0.184, -0.182, -0.181, -0.18, -0.178, -0.177, -0.176] },
      "x0.105": { F: [0.1, 0.134, 0.152, 0.167, 0.177, 0.183, 0.181, 0.179, 0.176, 0.173, 0.173, 0.172, 0.171, 0.17, 0.169, 0.168], B: [-0.1, -0.135, -0.152, -0.166, -0.176, -0.18, -0.178, -0.175, -0.173, -0.171, -0.17, -0.169, -0.167, -0.166, -0.165, -0.164] },
      shoulderY: [null, null, 0.184, 0.31, 0.359, 0.649, 0.709, 0.71, 0.653, 0.359, 0.308, 0.191, null, null]
    },
    top_puffer: {
      x0: { F: [0.165, 0.175, 0.172, 0.188, 0.201, 0.204, 0.197, 0.201, 0.214, 0.218, 0.205, 0.195, 0.205, 0.216, 0.214, 0.203], B: [-0.165, -0.175, -0.172, -0.188, -0.2, -0.202, -0.193, -0.197, -0.21, -0.214, -0.201, -0.191, -0.201, -0.212, -0.21, -0.199] },
      "x0.105": { F: [0.129, 0.143, 0.162, 0.179, 0.192, 0.195, 0.186, 0.19, 0.202, 0.205, 0.193, 0.183, 0.193, 0.203, 0.201, 0.191], B: [-0.129, -0.143, -0.163, -0.179, -0.191, -0.192, -0.181, -0.185, -0.198, -0.201, -0.189, -0.179, -0.189, -0.199, -0.197, -0.187] },
      shoulderY: [null, null, 0.237, 0.327, 0.402, 0.649, 0.709, 0.71, 0.653, 0.402, 0.327, 0.238, null, null]
    },
    top_blazer: {
      x0: { F: [0.108, 0.147, 0.187, 0.193, 0.193, 0.195, 0.193, 0.193, 0.185, 0.182, 0.181, 0.18, 0.178, 0.177, 0.177, 0.178], B: [-0.112, -0.148, -0.164, -0.179, -0.189, -0.193, -0.19, -0.187, -0.183, -0.18, -0.179, -0.178, -0.176, -0.175, -0.175, -0.176] },
      "x0.105": { F: [0.049, 0.136, 0.198, 0.198, 0.198, 0.198, 0.198, 0.179, 0.175, 0.17, 0.169, 0.167, 0.166, 0.164, 0.164, 0.166], B: [-0.053, -0.137, -0.155, -0.17, -0.18, -0.183, -0.179, -0.175, -0.172, -0.168, -0.166, -0.165, -0.164, -0.162, -0.162, -0.164] },
      shoulderY: [null, null, 0.199, 0.314, 0.352, 0.649, 0.709, 0.71, 0.653, 0.352, 0.312, 0.283, null, null]
    },
    top_cardigan: {
      x0: { F: [0.108, 0.144, 0.16, 0.188, 0.188, 0.189, 0.188, 0.188, 0.188, 0.188, 0.188, 0.188, 0.188, 0.188, 0.188, 0.181], B: [-0.112, -0.144, -0.16, -0.174, -0.183, -0.187, -0.185, -0.184, -0.182, -0.18, -0.18, -0.179, -0.179, -0.178, -0.178, -0.179] },
      "x0.105": { F: [0.049, 0.133, 0.151, 0.165, 0.176, 0.18, 0.179, 0.176, 0.173, 0.17, 0.169, 0.169, 0.168, 0.168, 0.168, 0.168], B: [-0.053, -0.134, -0.151, -0.165, -0.174, -0.178, -0.175, -0.173, -0.17, -0.168, -0.167, -0.167, -0.166, -0.166, -0.166, -0.166] },
      shoulderY: [null, null, null, 0.307, 0.352, 0.649, 0.709, 0.71, 0.653, 0.352, 0.306, 0.184, null, null]
    },
    top_crew: {
      x0: { F: [0.14, 0.145, 0.162, 0.175, 0.186, 0.191, 0.189, 0.187, 0.186, 0.186, 0.185, 0.185, 0.184, 0.183, 0.183, 0.182], B: [-0.14, -0.145, -0.162, -0.175, -0.185, -0.189, -0.186, -0.184, -0.182, -0.182, -0.181, -0.181, -0.18, -0.179, -0.179, -0.178] },
      "x0.105": { F: [0.098, 0.134, 0.152, 0.167, 0.177, 0.182, 0.18, 0.176, 0.174, 0.173, 0.173, 0.172, 0.172, 0.171, 0.171, 0.17], B: [-0.098, -0.135, -0.152, -0.166, -0.176, -0.179, -0.176, -0.172, -0.17, -0.169, -0.169, -0.168, -0.168, -0.167, -0.167, -0.166] },
      shoulderY: [null, null, 0.184, 0.31, 0.355, 0.649, 0.709, 0.71, 0.653, 0.355, 0.308, 0.191, null, null]
    },
    top_vest: {
      x0: { F: [0.141, 0.149, 0.154, 0.193, 0.193, 0.193, 0.193, 0.193, 0.193, 0.193, 0.193, 0.193, 0.193, 0.193, 0.193, 0.193], B: [-0.141, -0.149, -0.154, -0.166, -0.173, -0.178, -0.179, -0.179, -0.179, -0.18, -0.18, -0.179, -0.179, -0.178, -0.178, -0.178] },
      "x0.105": { F: [0.098, 0.128, 0.144, 0.157, 0.164, 0.169, 0.17, 0.17, 0.17, 0.17, 0.169, 0.169, 0.168, 0.168, 0.168, 0.196], B: [-0.098, -0.129, -0.144, -0.157, -0.162, -0.167, -0.167, -0.167, -0.167, -0.168, -0.167, -0.167, -0.166, -0.166, -0.166, -0.166] },
      shoulderY: [null, null, null, 0.293, 0.353, 0.649, 0.709, 0.71, 0.653, 0.353, 0.293, -0.233, null, null]
    }
  }
};

/* r9r：6 款上衣肩线、轮廓 sil(z)、前表面 Fz 与后表面 Bz 实测表（其余 5 款按平均差值从 OVERALLS_SURF 推算） */
const SHOULDER_SURF = {"X":[0.105,0.125,0.145,0.165,0.185,0.205,0.225,0.25,0.28,0.32],"Z":[-0.26,-0.24,-0.22,-0.2,-0.18,-0.16,-0.14,-0.12,-0.1,-0.08,-0.06,-0.04,-0.02,0,0.02,0.04,0.06,0.08,0.1,0.12,0.14,0.16,0.18,0.2,0.22,0.24,0.26],"YF":[0.34,0.32,0.3,0.28,0.26,0.24,0.22,0.2,0.18,0.16,0.14],"YB":[0.34,0.32,0.3,0.26,0.22,0.18,0.14,0.1,0.06,0.02,-0.02,-0.06,-0.1,-0.14,-0.18,-0.22],"R":{"hoodie":{"H":{"0.105":[0.244,0.297,0.309,0.329,0.35,0.353,0.347,0.376,0.376,0.376,0.376,0.376,0.376,0.376,0.376,0.376,0.376,0.376,0.366,0.335,0.306,0.255,0.184,-0.19,null,null,null],"0.125":[0.215,0.286,0.299,0.319,0.328,0.336,0.344,0.351,0.376,0.376,0.376,0.376,0.376,0.376,0.376,0.376,0.376,0.37,0.338,0.321,0.302,0.25,null,null,null,null,null],"0.145":[null,0.256,0.289,0.295,0.303,0.311,0.296,0.315,0.354,0.376,0.376,0.376,0.376,0.376,0.376,0.376,0.373,0.341,0.325,0.309,0.288,0.245,null,null,null,null,null],"0.165":[null,0.199,0.238,0.266,0.282,0.282,0.272,0.299,0.32,0.334,0.346,0.36,0.375,0.368,0.353,0.346,0.344,0.331,0.315,0.299,0.27,0.239,null,null,null,null,null],"0.185":[null,null,null,0.215,null,0.209,0.255,0.284,0.307,0.324,0.333,0.334,0.336,0.337,0.335,0.334,0.333,0.321,0.305,0.281,0.253,0.212,null,null,null,null,null],"0.205":[null,null,null,null,null,0.18,0.234,0.269,0.294,0.313,0.321,0.323,0.324,0.325,0.323,0.322,0.321,0.311,0.292,0.265,0.234,0.185,-1.454,null,null,null,null],"0.225":[null,null,null,null,null,null,0.205,0.252,0.279,0.302,0.309,0.311,0.312,0.314,0.312,0.31,0.309,0.301,0.276,0.25,0.207,-1.436,null,null,null,null,null],"0.25":[null,null,null,null,null,null,0.193,0.222,0.261,0.285,0.292,0.294,0.297,0.299,0.297,0.294,0.292,0.284,0.258,0.222,-1.447,null,null,null,null,null,null],"0.28":[null,null,null,null,null,null,null,-0.036,0.231,0.263,0.266,0.269,0.271,0.273,0.271,0.268,0.266,0.263,0.231,0.184,null,null,null,null,null,null,null],"0.32":[null,null,null,null,null,null,null,null,-0.24,0.211,0.217,0.222,0.228,0.233,0.228,0.222,0.217,0.211,0.18,null,null,null,null,null,null,null,null]},"sil":[0.244,0.297,0.309,0.329,0.35,0.353,0.347,0.376,0.376,0.376,0.376,0.376,0.376,0.376,0.376,0.376,0.376,0.376,0.366,0.335,0.306,0.255,0.184,-0.19,null,null,null],"Bz":{"0.105":[-0.19,-0.209,-0.229,-0.256,-0.265,-0.25,-0.223,-0.172,-0.168,-0.168,-0.167,-0.167,-0.167,-0.167,-0.167,-0.167],"0.145":[-0.107,-0.118,-0.187,-0.238,-0.252,-0.228,-0.172,-0.168,-0.154,-0.151,-0.15,-0.149,-0.148,-0.148,-0.149,-0.149],"0.185":[null,-0.086,-0.107,-0.137,-0.156,-0.171,-0.155,-0.14,-0.124,-0.121,-0.12,-0.119,-0.118,-0.118,-0.118,-0.118]},"Fz":{"0.105":[0.114,0.133,0.143,0.151,0.158,0.165,0.17,0.176,0.181,0.18,0.179],"0.145":[0.081,0.106,0.131,0.145,0.155,0.162,0.167,0.172,0.178,0.177,0.175],"0.185":[null,0.081,0.106,0.121,0.135,0.149,0.157,0.165,0.173,0.168,0.162]}},"trench":{"H":{"0.105":[null,null,null,-0.582,0.192,0.263,0.312,0.34,0.352,0.352,0.353,0.352,0.352,0.352,0.352,0.352,0.352,0.352,0.352,0.337,0.31,0.318,0.318,-0.512,-0.756,null,null],"0.125":[null,null,null,-0.61,0.185,0.259,0.307,0.327,0.344,0.352,0.352,0.352,0.359,0.364,0.358,0.352,0.352,0.352,0.34,0.323,0.306,0.314,0.314,-0.538,-0.782,null,null],"0.145":[null,null,null,-0.637,-0.416,0.254,0.293,0.315,0.334,0.346,0.352,0.352,0.352,0.352,0.352,0.352,0.352,0.343,0.326,0.311,0.292,0.309,0.309,-0.565,null,null,null],"0.165":[null,null,null,-0.69,-0.532,0.247,0.277,0.302,0.322,0.336,0.346,0.347,0.348,0.349,0.348,0.347,0.345,0.332,0.317,0.301,0.275,0.247,0.18,-0.643,null,null,null],"0.185":[null,null,null,null,-0.645,0.221,0.26,0.288,0.31,0.326,0.334,0.335,0.337,0.338,0.336,0.335,0.334,0.323,0.307,0.286,0.258,0.222,-0.6,-0.758,null,null,null],"0.205":[null,null,null,null,-0.758,0.192,0.244,0.274,0.297,0.315,0.322,0.324,0.325,0.326,0.325,0.323,0.322,0.313,0.297,0.269,0.244,0.196,-0.715,null,null,null,null],"0.225":[null,null,null,null,null,-0.713,0.216,0.257,0.283,0.305,0.311,0.312,0.314,0.315,0.313,0.312,0.31,0.304,0.28,0.255,0.217,-0.672,null,null,null,null,null],"0.25":[null,null,null,null,null,null,0.186,0.232,0.265,0.288,0.295,0.297,0.299,0.301,0.299,0.297,0.295,0.288,0.263,0.232,0.185,null,null,null,null,null,null],"0.28":[null,null,null,null,null,null,null,0.19,0.24,0.266,0.269,0.272,0.274,0.276,0.274,0.271,0.269,0.266,0.24,0.194,null,null,null,null,null,null,null],"0.32":[null,null,null,null,null,null,null,null,0.185,0.218,0.224,0.229,0.235,0.24,0.235,0.229,0.224,0.219,0.189,null,null,null,null,null,null,null,null]},"sil":[null,null,null,-0.582,0.192,0.263,0.312,0.34,0.352,0.352,0.353,0.352,0.359,0.364,0.358,0.352,0.352,0.352,0.352,0.337,0.31,0.318,0.318,-0.512,-0.756,null,null],"Bz":{"0.105":[-0.12,-0.136,-0.146,-0.161,-0.173,-0.183,-0.181,-0.178,-0.176,-0.174,-0.172,-0.17,-0.168,-0.166,-0.167,-0.17],"0.145":[-0.09,-0.115,-0.134,-0.158,-0.17,-0.18,-0.177,-0.175,-0.171,-0.159,-0.154,-0.151,-0.148,-0.145,-0.145,-0.152],"0.185":[null,-0.089,-0.11,-0.14,-0.16,-0.176,-0.164,-0.152,-0.14,-0.128,-0.124,-0.12,-0.117,-0.114,-0.114,-0.121]},"Fz":{"0.105":[0.116,0.135,0.194,0.194,0.194,0.194,0.194,0.194,0.194,0.194,0.194],"0.145":[0.083,0.108,0.194,0.194,0.194,0.194,0.17,0.176,0.182,0.181,0.18],"0.185":[null,0.084,0.109,0.124,0.138,0.153,0.161,0.169,0.178,0.174,0.169]}},"top_tee":{"H":{"0.105":[null,null,null,null,null,0.24,0.299,0.334,0.351,0.366,0.366,0.366,0.366,0.366,0.366,0.366,0.366,0.366,0.349,0.331,0.299,0.241,null,null,null,null,null],"0.125":[null,null,null,null,null,0.233,0.294,0.321,0.34,0.352,0.366,0.366,0.366,0.366,0.366,0.366,0.366,0.352,0.335,0.317,0.294,0.234,null,null,null,null,null],"0.145":[null,null,null,null,null,0.225,0.281,0.307,0.329,0.343,0.352,0.352,0.356,0.366,0.356,0.352,0.352,0.338,0.322,0.305,0.28,0.227,null,null,null,null,null],"0.165":[null,null,null,null,null,0.218,0.263,0.293,0.316,0.332,0.343,0.344,0.346,0.347,0.345,0.344,0.343,0.328,0.312,0.292,0.262,0.221,null,null,null,null,null],"0.185":[null,null,null,null,null,0.191,0.246,0.278,0.302,0.321,0.331,0.333,0.334,0.335,0.333,0.332,0.331,0.318,0.302,0.273,0.245,0.195,null,null,null,null,null],"0.205":[null,null,null,null,null,null,0.217,0.26,0.288,0.31,0.319,0.32,0.322,0.323,0.322,0.32,0.319,0.308,0.285,0.258,0.218,-1.431,-1.454,null,null,null,null],"0.225":[null,null,null,null,null,null,0.187,0.242,0.273,0.298,0.307,0.308,0.31,0.311,0.31,0.308,0.307,0.297,0.27,0.242,0.191,-1.436,null,null,null,null,null],"0.25":[null,null,null,null,null,null,null,0.206,0.253,0.279,0.288,0.291,0.293,0.295,0.293,0.29,0.288,0.278,0.251,0.207,-1.447,null,null,null,null,null,null],"0.28":[null,null,null,null,null,null,null,0.142,0.216,0.256,0.261,0.264,0.266,0.269,0.266,0.263,0.261,0.256,0.217,null,null,null,null,null,null,null,null],"0.32":[null,null,null,null,null,null,null,null,0.195,0.2,0.205,0.211,0.217,0.222,0.217,0.211,0.206,0.2,null,null,null,null,null,null,null,null,null]},"sil":[null,null,null,null,null,0.24,0.299,0.334,0.351,0.366,0.366,0.366,0.366,0.366,0.366,0.366,0.366,0.366,0.349,0.331,0.299,0.241,-1.454,null,null,null,null],"Bz":{"0.105":[-0.114,-0.131,-0.14,-0.154,-0.164,-0.173,-0.168,-0.163,-0.158,-0.157,-0.157,-0.156,-0.156,-0.156,-0.156,-0.156],"0.145":[-0.084,-0.108,-0.127,-0.15,-0.161,-0.17,-0.165,-0.157,-0.139,-0.135,-0.134,-0.132,-0.131,-0.132,-0.132,-0.133],"0.185":[null,-0.082,-0.102,-0.131,-0.15,-0.164,-0.145,-0.127,-0.109,-0.105,-0.104,-0.102,-0.1,-0.101,-0.102,-0.102]},"Fz":{"0.105":[0.11,0.13,0.14,0.147,0.154,0.16,0.165,0.17,0.175,0.174,0.172],"0.145":[0.078,0.102,0.126,0.14,0.15,0.157,0.162,0.167,0.172,0.17,0.168],"0.185":[null,0.078,0.102,0.116,0.129,0.143,0.15,0.158,0.166,0.16,0.153]}},"top_puffer":{"H":{"0.105":[null,null,null,0.032,0.237,0.286,0.327,0.385,0.402,0.402,0.402,0.402,0.402,0.402,0.402,0.402,0.402,0.402,0.402,0.385,0.327,0.285,0.238,0.046,null,null,null],"0.125":[null,null,null,0.025,0.231,0.282,0.316,0.335,0.39,0.402,0.402,0.402,0.402,0.402,0.402,0.402,0.402,0.402,0.39,0.332,0.315,0.281,0.233,0.038,null,null,null],"0.145":[null,null,null,0.017,0.225,0.277,0.305,0.324,0.339,0.395,0.402,0.402,0.402,0.402,0.402,0.402,0.402,0.395,0.337,0.318,0.303,0.277,0.227,0.03,null,null,null],"0.165":[null,null,null,null,0.219,0.266,0.292,0.312,0.329,0.341,0.349,0.371,0.392,0.402,0.392,0.371,0.349,0.338,0.323,0.309,0.291,0.266,0.222,null,null,null,null],"0.185":[null,null,null,null,0.209,0.251,0.278,0.3,0.319,0.331,0.338,0.339,0.34,0.341,0.34,0.339,0.338,0.329,0.314,0.3,0.275,0.25,0.212,null,null,null,null],"0.205":[null,null,null,null,0.183,0.23,0.263,0.287,0.307,0.322,0.327,0.328,0.329,0.33,0.329,0.328,0.327,0.32,0.305,0.284,0.26,0.231,0.187,null,null,null,null],"0.225":[null,null,null,null,null,0.204,0.248,0.274,0.295,0.312,0.316,0.317,0.319,0.32,0.318,0.317,0.315,0.311,0.294,0.27,0.247,0.206,null,null,null,null,null],"0.25":[null,null,null,null,null,null,0.218,0.255,0.278,0.299,0.302,0.303,0.305,0.306,0.305,0.303,0.302,0.299,0.277,0.254,0.219,null,null,null,null,null,null],"0.28":[null,null,null,null,null,null,0.188,0.225,0.259,0.276,0.279,0.281,0.283,0.285,0.283,0.281,0.279,0.276,0.257,0.226,0.182,null,null,null,null,null,null],"0.32":[null,null,null,null,null,null,null,0.214,0.219,0.244,0.247,0.249,0.251,0.254,0.251,0.249,0.246,0.244,0.22,null,null,null,null,null,null,null,null]},"sil":[null,null,null,0.032,0.237,0.286,0.327,0.385,0.402,0.402,0.402,0.402,0.402,0.402,0.402,0.402,0.402,0.402,0.402,0.385,0.327,0.285,0.238,0.046,null,null,null],"Bz":{"0.105":[-0.136,-0.143,-0.154,-0.171,-0.185,-0.197,-0.187,-0.179,-0.191,-0.204,-0.195,-0.183,-0.184,-0.194,-0.203,-0.192],"0.145":[-0.099,-0.124,-0.145,-0.168,-0.182,-0.193,-0.183,-0.169,-0.185,-0.199,-0.189,-0.172,-0.173,-0.188,-0.198,-0.184],"0.185":[-0.027,-0.099,-0.12,-0.153,-0.176,-0.19,-0.165,-0.139,-0.155,-0.171,-0.159,-0.142,-0.143,-0.157,-0.168,-0.154]},"Fz":{"0.105":[0.136,0.143,0.154,0.162,0.171,0.179,0.186,0.192,0.199,0.195,0.191],"0.145":[0.099,0.117,0.145,0.159,0.168,0.176,0.182,0.189,0.195,0.192,0.187],"0.185":[0.019,0.092,0.12,0.136,0.152,0.167,0.176,0.185,0.192,0.184,0.172]}},"top_crew":{"H":{"0.105":[null,null,null,null,0.184,0.259,0.31,0.339,0.355,0.374,0.374,0.374,0.374,0.374,0.374,0.374,0.374,0.374,0.355,0.336,0.308,0.258,0.191,null,null,null,null],"0.125":[null,null,null,null,null,0.255,0.305,0.326,0.343,0.36,0.374,0.374,0.374,0.374,0.374,0.374,0.374,0.36,0.339,0.322,0.305,0.254,0.185,null,null,null,null],"0.145":[null,null,null,null,null,0.25,0.291,0.313,0.333,0.346,0.352,0.36,0.374,0.374,0.374,0.36,0.352,0.342,0.326,0.31,0.29,0.25,null,null,null,null,null],"0.165":[null,null,null,null,null,0.244,0.274,0.3,0.321,0.335,0.345,0.346,0.348,0.349,0.347,0.346,0.345,0.332,0.316,0.3,0.273,0.244,null,null,null,null,null],"0.185":[null,null,null,null,null,0.215,0.258,0.286,0.308,0.325,0.333,0.335,0.336,0.337,0.336,0.334,0.333,0.322,0.306,0.283,0.255,0.217,null,null,null,null,null],"0.205":[null,null,null,null,null,0.186,0.239,0.271,0.295,0.314,0.322,0.323,0.325,0.326,0.324,0.323,0.321,0.312,0.294,0.267,0.239,0.19,-1.454,null,null,null,null],"0.225":[null,null,null,null,null,null,0.211,0.254,0.281,0.304,0.31,0.311,0.313,0.314,0.313,0.311,0.31,0.303,0.278,0.253,0.212,-1.436,null,null,null,null,null],"0.25":[null,null,null,null,null,null,0.193,0.227,0.263,0.286,0.293,0.296,0.298,0.3,0.298,0.296,0.293,0.286,0.261,0.227,0.18,null,null,null,null,null,null],"0.28":[null,null,null,null,null,null,null,0.185,0.236,0.265,0.267,0.27,0.272,0.275,0.272,0.27,0.267,0.265,0.236,0.189,null,null,null,null,null,null,null],"0.32":[null,null,null,null,null,null,null,null,0.18,0.215,0.22,0.226,0.231,0.237,0.231,0.226,0.22,0.215,0.185,null,null,null,null,null,null,null,null]},"sil":[null,null,null,null,0.184,0.259,0.31,0.339,0.355,0.374,0.374,0.374,0.374,0.374,0.374,0.374,0.374,0.374,0.355,0.336,0.308,0.258,0.191,null,null,null,null],"Bz":{"0.105":[-0.119,-0.135,-0.144,-0.16,-0.171,-0.181,-0.177,-0.174,-0.17,-0.17,-0.169,-0.169,-0.168,-0.167,-0.167,-0.166],"0.145":[-0.089,-0.113,-0.133,-0.156,-0.168,-0.178,-0.174,-0.17,-0.157,-0.153,-0.152,-0.151,-0.15,-0.15,-0.149,-0.148],"0.185":[null,-0.088,-0.108,-0.138,-0.158,-0.173,-0.158,-0.142,-0.127,-0.123,-0.122,-0.121,-0.12,-0.119,-0.119,-0.118]},"Fz":{"0.105":[0.115,0.134,0.144,0.152,0.159,0.167,0.172,0.177,0.183,0.182,0.181],"0.145":[0.082,0.107,0.132,0.147,0.156,0.163,0.169,0.174,0.18,0.179,0.177],"0.185":[null,0.082,0.108,0.122,0.136,0.151,0.159,0.167,0.175,0.17,0.165]}},"top_blazer":{"H":{"0.105":[null,null,null,null,0.199,0.267,0.314,0.341,0.352,0.352,0.353,0.352,0.352,0.352,0.352,0.352,0.352,0.352,0.352,0.338,0.312,0.266,0.283,null,null,null,null],"0.125":[null,null,null,null,0.193,0.262,0.308,0.328,0.345,0.352,0.352,0.352,0.359,0.364,0.358,0.352,0.352,0.352,0.341,0.324,0.308,0.262,0.278,null,null,null,null],"0.145":[null,null,null,null,0.186,0.258,0.295,0.316,0.334,0.347,0.352,0.352,0.352,0.352,0.352,0.352,0.352,0.344,0.327,0.312,0.295,0.257,0.192,null,null,null,null],"0.165":[null,null,null,null,0.179,0.25,0.279,0.303,0.324,0.337,0.346,0.347,0.349,0.35,0.348,0.347,0.346,0.333,0.318,0.302,0.277,0.25,0.186,null,null,null,null],"0.185":[null,null,null,null,null,0.227,0.263,0.29,0.311,0.326,0.335,0.336,0.337,0.338,0.337,0.336,0.334,0.324,0.308,0.288,0.26,0.228,0.18,null,null,null,null],"0.205":[null,null,null,null,null,0.198,0.247,0.276,0.299,0.316,0.323,0.325,0.326,0.327,0.325,0.324,0.323,0.314,0.299,0.271,0.246,0.201,-1.454,null,null,null,null],"0.225":[null,null,null,null,null,null,0.222,0.26,0.285,0.306,0.311,0.313,0.314,0.316,0.314,0.313,0.311,0.305,0.282,0.257,0.222,-1.436,null,null,null,null,null],"0.25":[null,null,null,null,null,null,0.186,0.237,0.267,0.29,0.296,0.298,0.3,0.301,0.3,0.298,0.296,0.289,0.265,0.237,0.19,null,null,null,null,null,null],"0.28":[null,null,null,null,null,null,null,0.196,0.245,0.268,0.27,0.273,0.275,0.278,0.275,0.273,0.27,0.268,0.244,0.198,null,null,null,null,null,null,null],"0.32":[null,null,null,null,null,null,null,null,0.19,0.222,0.228,0.233,0.239,0.244,0.239,0.233,0.228,0.222,0.194,null,null,null,null,null,null,null,null]},"sil":[null,null,null,null,0.199,0.267,0.314,0.341,0.352,0.352,0.353,0.352,0.359,0.364,0.358,0.352,0.352,0.352,0.352,0.338,0.312,0.266,0.283,null,null,null,null],"Bz":{"0.105":[-0.121,-0.137,-0.147,-0.163,-0.175,-0.185,-0.181,-0.177,-0.174,-0.17,-0.167,-0.166,-0.164,-0.163,-0.161,-0.163],"0.145":[-0.091,-0.116,-0.136,-0.159,-0.171,-0.182,-0.178,-0.174,-0.17,-0.158,-0.148,-0.145,-0.142,-0.14,-0.137,-0.14],"0.185":[null,-0.09,-0.111,-0.142,-0.163,-0.178,-0.166,-0.153,-0.14,-0.127,-0.118,-0.115,-0.111,-0.108,-0.106,-0.109]},"Fz":{"0.105":[0.117,0.136,0.147,0.198,0.198,0.198,0.198,0.198,0.198,0.198,0.198],"0.145":[0.084,0.11,0.135,0.151,0.159,0.166,0.172,0.178,0.183,0.182,0.181],"0.185":[null,0.085,0.111,0.126,0.14,0.155,0.163,0.172,0.18,0.176,0.171]}}}};

function sampleSurfaceY(arr, y) {
  const Y = OVERALLS_SURF.Y;
  if (y >= Y[0]) return arr[0];
  const last = Y.length - 1;
  if (y <= Y[last]) return arr[last];
  for (let i = 0; i < last; i++) {
    if (y <= Y[i] && y >= Y[i + 1]) {
      const t = (Y[i] - y) / (Y[i] - Y[i + 1]);
      return arr[i] + (arr[i + 1] - arr[i]) * t;
    }
  }
  return arr[last];
}

function resolveShoulderCrestY(shoulderYArr) {
  const Z = OVERALLS_SURF.Z;
  let best = 0.352;
  for (let i = 0; i < Z.length; i++) {
    if (Z[i] < -0.105 || Z[i] > 0.105) continue;
    const v = shoulderYArr[i];
    if (typeof v === "number" && v < 0.50 && v > best) {
      best = v;
    }
  }
  return best;
}

/* r9r：通用 1D 单调数组线性插值（跳过 null，支持升序/降序轴） */
function sampleAxis1D(axis, arr, val, minValid = -Infinity) {
  const n = axis.length;
  const desc = axis[0] > axis[n - 1];
  const clamped = desc
    ? (val >= axis[0] ? axis[0] : (val <= axis[n - 1] ? axis[n - 1] : val))
    : (val <= axis[0] ? axis[0] : (val >= axis[n - 1] ? axis[n - 1] : val));

  for (let i = 0; i < n - 1; i++) {
    const a = axis[i];
    const b = axis[i + 1];
    const inSeg = desc ? (clamped <= a && clamped >= b) : (clamped >= a && clamped <= b);
    if (!inSeg) continue;
    const va = arr[i];
    const vb = arr[i + 1];
    const okA = typeof va === "number" && Number.isFinite(va) && va > minValid;
    const okB = typeof vb === "number" && Number.isFinite(vb) && vb > minValid;
    const t = Math.abs(b - a) > 1e-6 ? (clamped - a) / (b - a) : 0;
    if (okA && okB) return va + (vb - va) * t;
    if (okA) return va;
    if (okB) return vb;
  }
  let best = null;
  let bestD = Infinity;
  for (let i = 0; i < n; i++) {
    const v = arr[i];
    if (typeof v === "number" && Number.isFinite(v) && v > minValid) {
      const d = Math.abs(axis[i] - clamped);
      if (d < bestD) {
        bestD = d;
        best = v;
      }
    }
  }
  return best;
}

/* 预计算 6 款实测上衣在 x=0.145 / 0.185 相对于 x=0.105 的 Fz/Bz 平均差值，供其余 5 款上衣推算 */
const SHOULDER_AVG_DELTA = (() => {
  const keys = Object.keys(SHOULDER_SURF.R);
  const f145 = [];
  const f185 = [];
  for (let i = 0; i < SHOULDER_SURF.YF.length; i++) {
    let s145 = 0, c145 = 0, s185 = 0, c185 = 0;
    for (let k = 0; k < keys.length; k++) {
      const fz = SHOULDER_SURF.R[keys[k]].Fz;
      const v0 = fz["0.105"][i];
      const v1 = fz["0.145"][i];
      const v2 = fz["0.185"][i];
      if (typeof v0 === "number" && typeof v1 === "number") { s145 += (v1 - v0); c145++; }
      if (typeof v0 === "number" && typeof v2 === "number") { s185 += (v2 - v0); c185++; }
    }
    f145.push(c145 ? s145 / c145 : -0.008);
    f185.push(c185 ? s185 / c185 : -0.020);
  }
  const b145 = [];
  const b185 = [];
  for (let i = 0; i < SHOULDER_SURF.YB.length; i++) {
    let s145 = 0, c145 = 0, s185 = 0, c185 = 0;
    for (let k = 0; k < keys.length; k++) {
      const bz = SHOULDER_SURF.R[keys[k]].Bz;
      const v0 = bz["0.105"][i];
      const v1 = bz["0.145"][i];
      const v2 = bz["0.185"][i];
      if (typeof v0 === "number" && typeof v1 === "number") { s145 += (v1 - v0); c145++; }
      if (typeof v0 === "number" && typeof v2 === "number") { s185 += (v2 - v0); c185++; }
    }
    b145.push(c145 ? s145 / c145 : 0.018);
    b185.push(c185 ? s185 / c185 : 0.042);
  }
  return { f145, f185, b145, b185 };
})();

function sampleShoulderH(topKey, xAbs, z) {
  const sData = SHOULDER_SURF.R[topKey];
  if (sData) {
    const X = SHOULDER_SURF.X;
    const ax = Math.max(X[0], Math.min(X[X.length - 1], Math.abs(xAbs)));
    let i0 = 0;
    let i1 = 0;
    let tx = 0;
    if (ax >= X[X.length - 1]) {
      i0 = i1 = X.length - 1;
    } else {
      for (let i = 0; i < X.length - 1; i++) {
        if (ax >= X[i] && ax <= X[i + 1]) {
          i0 = i;
          i1 = i + 1;
          tx = (ax - X[i]) / (X[i + 1] - X[i]);
          break;
        }
      }
    }
    const h0 = sampleAxis1D(SHOULDER_SURF.Z, sData.H[String(X[i0])], z, 0.05);
    const h1 = sampleAxis1D(SHOULDER_SURF.Z, sData.H[String(X[i1])], z, 0.05);
    if (h0 !== null && h1 !== null) return h0 + (h1 - h0) * tx;
    if (h0 !== null) return h0;
    if (h1 !== null) return h1;
  }
  const surf = OVERALLS_SURF.R[topKey] || OVERALLS_SURF.R.hoodie;
  const baseCrest = resolveShoulderCrestY(surf.shoulderY);
  const dx = Math.max(0, Math.abs(xAbs) - 0.105);
  const xDrop = 0.035 * Math.min(1.25, dx / 0.065);
  const zRoll = 0.018 * Math.min(1, (z * z) / (0.085 * 0.085));
  return baseCrest - xDrop - zRoll;
}

function sampleSilhouetteY(topKey, z) {
  const sData = SHOULDER_SURF.R[topKey];
  if (sData) {
    const v = sampleAxis1D(SHOULDER_SURF.Z, sData.sil, z, 0.05);
    if (v !== null) return v;
  }
  const surf = OVERALLS_SURF.R[topKey] || OVERALLS_SURF.R.hoodie;
  return resolveShoulderCrestY(surf.shoulderY);
}

function sampleStrapFrontZ(topKey, xAbs, y) {
  const ax = Math.max(0.105, Math.min(0.185, Math.abs(xAbs)));
  const sData = SHOULDER_SURF.R[topKey];
  if (sData && y >= 0.14) {
    const keys = ["0.105", "0.145", "0.185"];
    let c0 = 0, c1 = 1, tc = 0;
    if (ax >= 0.145) {
      c0 = 1; c1 = 2; tc = (ax - 0.145) / (0.185 - 0.145);
    } else {
      c0 = 0; c1 = 1; tc = (ax - 0.105) / (0.145 - 0.105);
    }
    const z0 = sampleAxis1D(SHOULDER_SURF.YF, sData.Fz[keys[c0]], y, -0.5);
    const z1 = sampleAxis1D(SHOULDER_SURF.YF, sData.Fz[keys[c1]], y, -0.5);
    if (z0 !== null && z1 !== null) return z0 + (z1 - z0) * tc;
    if (z0 !== null) return z0;
    if (z1 !== null) return z1;
  }
  const surf = OVERALLS_SURF.R[topKey] || OVERALLS_SURF.R.hoodie;
  const baseZ = sampleSurfaceY(surf["x0.105"].F, y);
  if (ax <= 0.1051) return baseZ;
  const d145 = sampleAxis1D(SHOULDER_SURF.YF, SHOULDER_AVG_DELTA.f145, y, -1) || -0.008;
  const d185 = sampleAxis1D(SHOULDER_SURF.YF, SHOULDER_AVG_DELTA.f185, y, -1) || -0.020;
  if (ax <= 0.145) return baseZ + d145 * ((ax - 0.105) / 0.04);
  return baseZ + d145 + (d185 - d145) * ((ax - 0.145) / 0.04);
}

function sampleStrapBackZ(topKey, xAbs, y) {
  const ax = Math.max(0.105, Math.min(0.185, Math.abs(xAbs)));
  const sData = SHOULDER_SURF.R[topKey];
  if (sData) {
    const keys = ["0.105", "0.145", "0.185"];
    let c0 = 0, c1 = 1, tc = 0;
    if (ax >= 0.145) {
      c0 = 1; c1 = 2; tc = (ax - 0.145) / (0.185 - 0.145);
    } else {
      c0 = 0; c1 = 1; tc = (ax - 0.105) / (0.145 - 0.105);
    }
    const z0 = sampleAxis1D(SHOULDER_SURF.YB, sData.Bz[keys[c0]], y, -1.0);
    const z1 = sampleAxis1D(SHOULDER_SURF.YB, sData.Bz[keys[c1]], y, -1.0);
    if (z0 !== null && z1 !== null) return z0 + (z1 - z0) * tc;
    if (z0 !== null) return z0;
    if (z1 !== null) return z1;
  }
  const surf = OVERALLS_SURF.R[topKey] || OVERALLS_SURF.R.hoodie;
  const baseZ = sampleSurfaceY(surf["x0.105"].B, y);
  if (ax <= 0.1051) return baseZ;
  const d145 = sampleAxis1D(SHOULDER_SURF.YB, SHOULDER_AVG_DELTA.b145, y, -1) || 0.018;
  const d185 = sampleAxis1D(SHOULDER_SURF.YB, SHOULDER_AVG_DELTA.b185, y, -1) || 0.042;
  if (ax <= 0.145) return baseZ + d145 * ((ax - 0.105) / 0.04);
  return baseZ + d145 + (d185 - d145) * ((ax - 0.145) / 0.04);
}

function buildBottomsAndAccessories(THREE, core) {
  const out = {};

  function addPelvis(b, mainHex, beltHex, topY = 1.24) {
    b.addTorsoLoft([
      { y: topY, rx: 0.214, zF: 0.168, zB: -0.166, b0: "waist", w0: 1, hex: beltHex || mainHex },
      { y: topY - 0.055, rx: 0.218, zF: 0.170, zB: -0.168, b0: "waist", w0: 1, hex: mainHex },
      { y: 1.11, rx: 0.232, zF: 0.174, zB: -0.176, b0: "waist", w0: 1, hex: mainHex },
      { y: 1.01, rx: 0.238, zF: 0.172, zB: -0.178, b0: "waist", w0: 1, hex: mainHex }
    ], { capTop: true });
  }

  function addStandardLegs(b, opts) {
    const {
      hex, cuffHex = null,
      rxThigh = 0.128, rzThigh = 0.152,
      rxKnee = 0.110, rzKnee = 0.128,
      rxAnkle = 0.094, rzAnkle = 0.108,
      endLy = -0.42
    } = opts;
    for (const side of [1, -1]) {
      b.addLegLoft(side, [
        { bone: "thigh", ly: 0.01, rx: rxThigh, rz: rzThigh, ox: 0.004, oz: 0.002, w0: 0.72, blendWaist: true, hex },
        { bone: "thigh", ly: -0.19, rx: (rxThigh + rxKnee) * 0.5, rz: (rzThigh + rzKnee) * 0.5, ox: 0.018, oz: 0.006, w0: 1, hex },
        { bone: "thigh", ly: -0.442, rx: rxKnee, rz: rzKnee, ox: 0.043, oz: 0.004, w0: 0.5, hex },
        { bone: "shin", ly: -0.18, rx: (rxKnee + rxAnkle) * 0.5, rz: (rzKnee + rzAnkle) * 0.5, ox: 0.016, oz: -0.007, w0: 1, hex },
        { bone: "shin", ly: endLy + 0.07, rx: rxAnkle, rz: rzAnkle, ox: 0.028, oz: -0.005, w0: 1, hex: cuffHex || hex },
        { bone: "shin", ly: endLy, rx: rxAnkle * 0.96, rz: rzAnkle * 0.96, ox: 0.031, oz: -0.004, w0: 1, hex: cuffHex || hex }
      ]);
    }
  }

  /* r9r：按指定上衣实测表面构建贴合变体（前胸 y≤0.20 保持 x=±0.105，之后斜移至肩顶 x=±0.178 紧压肩面并夹取外沿 ≤ sil(z)，背面由肩线斜下收至后裤腰 x=±0.105） */
  function buildOverallsForTop(topKey) {
    const key = OVERALLS_SURF.R[topKey] ? topKey : "hoodie";
    const surf = OVERALLS_SURF.R[key];
    const gapBody = 0.008;
    const gapTop = 0.004;
    const bibGap = 0.010;
    const strapW = 0.044;
    const strapD = 0.022;
    const strapTopD = 0.016;
    const bibD = 0.024;
    const halfBibD = bibD * 0.5;

    const b = core.createBuilder("#4E74A6");
    addPelvis(b, "#4E74A6", "#3E5F8C", 1.26);
    addStandardLegs(b, { hex: "#4E74A6", cuffHex: "#6D92C2", rxThigh: 0.132, rzThigh: 0.154, rxKnee: 0.114, rzKnee: 0.132, rxAnkle: 0.102, rzAnkle: 0.116 });

    /* 围兜中心 z（保持锁定现状） */
    let maxBibF = 0;
    const bibSampleYs = [0.14, 0.12, 0.08, 0.04, 0, -0.04, -0.08, -0.12, -0.16];
    for (let i = 0; i < bibSampleYs.length; i++) {
      const sy = bibSampleYs[i];
      const f0 = sampleSurfaceY(surf.x0.F, sy);
      const fs = sampleSurfaceY(surf["x0.105"].F, sy);
      if (f0 > maxBibF) maxBibF = f0;
      if (fs > maxBibF) maxBibF = fs;
    }
    const bibZ = maxBibF + bibGap + halfBibD;

    b.addBoxOnBone("chest", { x: 0, y: -0.052, z: bibZ, w: 0.255, h: 0.386, d: bibD, hex: "#4E74A6" });
    const bridgeD = Math.max(0.036, (bibZ + 0.006) - 0.162);
    b.addBoxOnBone("chest", { x: 0, y: -0.232, z: 0.162 + bridgeD * 0.5, w: 0.255, h: 0.052, d: bridgeD, hex: "#3E5F8C" });
    b.addBoxOnBone("chest", { x: 0, y: -0.008, z: bibZ + 0.018, w: 0.145, h: 0.110, d: 0.018, hex: "#3D5D8A" });

    /* 构造贴合肩线的 3D 节点序列（每节点含 xAbs, y, z, d, normal[nx,ny,nz], onCrest） */
    const frontZAt = (xAbs, y, d) => sampleStrapFrontZ(key, xAbs, y) + gapBody + d * 0.5;
    const backZAt = (xAbs, y, d) => sampleStrapBackZ(key, xAbs, y) - gapBody - d * 0.5;
    const crestNodeY = (xAbs, z, d) => {
      const surfH = sampleShoulderH(key, xAbs, z);
      const silY = sampleSilhouetteY(key, z);
      const ideal = surfH + gapTop + d * 0.5;
      const maxAllowed = silY - d * 0.5;
      const minAllowed = surfH + 0.002 + d * 0.5;
      return ideal > maxAllowed ? Math.max(minAllowed, maxAllowed) : ideal;
    };

    const frontStartZ = Math.max(frontZAt(0.105, 0.134, strapD), bibZ);
    const backEndZ = backZAt(0.105, -0.235, strapD);

    const strapNodes = [
      /* 前胸段（y≤0.20 严格保持 x=±0.105，衔接围兜与铜扣） */
      { x: 0.105, y: 0.134, z: frontStartZ,                 d: strapD,    n: [0.00, 0.00,  1.00], crest: false },
      { x: 0.105, y: 0.168, z: frontZAt(0.105, 0.168, 0.022), d: strapD,  n: [0.00, 0.02,  1.00], crest: false },
      { x: 0.105, y: 0.200, z: frontZAt(0.105, 0.200, 0.022), d: strapD,  n: [0.04, 0.08,  0.99], crest: false },
      /* 前胸斜向外上过渡到肩头 */
      { x: 0.125, y: 0.240, z: frontZAt(0.125, 0.240, 0.022), d: strapD,  n: [0.10, 0.18,  0.98], crest: false },
      { x: 0.150, y: 0.280, z: frontZAt(0.150, 0.280, 0.020), d: 0.020,   n: [0.14, 0.36,  0.92], crest: false },
      { x: 0.170, y: 0.312, z: frontZAt(0.170, 0.312, 0.018), d: 0.018,   n: [0.16, 0.62,  0.77], crest: true  },
      /* 过肩顶段（x≈±0.178，厚度缩至 0.016，紧压肩面且外沿 ≤ sil(z)） */
      { x: 0.176, y: crestNodeY(0.176,  0.075, strapTopD), z:  0.075, d: strapTopD, n: [0.14, 0.86,  0.49], crest: true },
      { x: 0.178, y: crestNodeY(0.178,  0.040, strapTopD), z:  0.040, d: strapTopD, n: [0.12, 0.96,  0.24], crest: true },
      { x: 0.178, y: crestNodeY(0.178,  0.000, strapTopD), z:  0.000, d: strapTopD, n: [0.12, 0.99,  0.00], crest: true },
      { x: 0.178, y: crestNodeY(0.178, -0.040, strapTopD), z: -0.040, d: strapTopD, n: [0.12, 0.96, -0.24], crest: true },
      { x: 0.176, y: crestNodeY(0.176, -0.075, strapTopD), z: -0.075, d: strapTopD, n: [0.14, 0.84, -0.52], crest: true },
      /* 背面从肩线（x≥0.168，避开 x<0.14 && y>0.25 脖根区）斜下收至后裤腰 x=±0.105 */
      { x: 0.174, y: 0.296, z: backZAt(0.174, 0.296, 0.018),  d: 0.018,   n: [0.16, 0.56, -0.81], crest: true  },
      { x: 0.168, y: 0.260, z: backZAt(0.168, 0.260, 0.020),  d: 0.020,   n: [0.14, 0.30, -0.94], crest: false },
      { x: 0.158, y: 0.220, z: backZAt(0.158, 0.220, 0.022),  d: strapD,  n: [0.12, 0.14, -0.98], crest: false },
      { x: 0.148, y: 0.160, z: backZAt(0.148, 0.160, 0.022),  d: strapD,  n: [0.08, 0.06, -0.99], crest: false },
      { x: 0.138, y: 0.100, z: backZAt(0.138, 0.100, 0.022),  d: strapD,  n: [0.06, 0.02, -1.00], crest: false },
      { x: 0.128, y: 0.020, z: backZAt(0.128, 0.020, 0.022),  d: strapD,  n: [0.04, 0.00, -1.00], crest: false },
      { x: 0.121, y: -0.040, z: backZAt(0.121, -0.040, 0.022), d: strapD, n: [0.03, 0.00, -1.00], crest: false },
      { x: 0.115, y: -0.100, z: backZAt(0.115, -0.100, 0.022), d: strapD, n: [0.02, 0.00, -1.00], crest: false },
      { x: 0.110, y: -0.160, z: backZAt(0.110, -0.160, 0.022), d: strapD, n: [0.01, 0.00, -1.00], crest: false },
      { x: 0.105, y: -0.235, z: backEndZ,                     d: strapD,  n: [0.00, 0.00, -1.00], crest: false }
    ];

    const rearBridgeD = Math.max(0.036, -0.162 - (backEndZ - 0.006));
    const rearBridgeZ = -0.162 - rearBridgeD * 0.5;
    const buckleZ = Math.max(bibZ, frontStartZ) + 0.012;

    const { Euler, Matrix4, Quaternion, Vector3 } = THREE;
    const basisMat = new Matrix4();
    const segEuler = new Euler();
    const segQuat = new Quaternion();
    const xAxis = new Vector3();
    const yAxis = new Vector3();
    const zAxis = new Vector3();
    const cornerV = new Vector3();

    for (const side of [1, -1]) {
      for (let i = 0; i < strapNodes.length - 1; i++) {
        const a = strapNodes[i];
        const c = strapNodes[i + 1];
        const x0 = side * a.x, y0 = a.y, z0 = a.z;
        const x1 = side * c.x, y1 = c.y, z1 = c.z;
        const dx = x1 - x0;
        const dy = y1 - y0;
        const dz = z1 - z0;
        const segLen = Math.hypot(dx, dy, dz);
        if (segLen < 1e-4) continue;

        yAxis.set(dx, dy, dz).normalize();
        zAxis.set(
          side * (a.n[0] + c.n[0]),
          a.n[1] + c.n[1],
          a.n[2] + c.n[2]
        ).normalize();
        xAxis.crossVectors(yAxis, zAxis);
        if (xAxis.lengthSq() < 1e-6) xAxis.set(1, 0, 0);
        else xAxis.normalize();
        zAxis.crossVectors(xAxis, yAxis).normalize();

        basisMat.makeBasis(xAxis, yAxis, zAxis);
        segEuler.setFromRotationMatrix(basisMat, "XYZ");
        segQuat.setFromEuler(segEuler);

        const segD = (a.d + c.d) * 0.5;
        const boxH = segLen + 0.010;
        let mx = (x0 + x1) * 0.5;
        let my = (y0 + y1) * 0.5;
        let mz = (z0 + z1) * 0.5;

        /* 过肩段按旋转后实际 8 个盒子顶点检查并夹取：外表面上沿 ≤ sil(z)，同时保持 ≥0.002 间隙 */
        if (a.crest || c.crest) {
          const hw = strapW * 0.5;
          const hh = boxH * 0.5;
          const hd = segD * 0.5;
          let maxExcess = 0;
          for (const sx of [-hw, hw]) {
            for (const sy of [-hh, hh]) {
              for (const sz of [-hd, hd]) {
                cornerV.set(sx, sy, sz).applyQuaternion(segQuat);
                const cy = my + cornerV.y;
                const cz = mz + cornerV.z;
                if (cz >= -0.10 && cz <= 0.10) {
                  const silAtZ = sampleSilhouetteY(key, cz);
                  if (cy - silAtZ > maxExcess) maxExcess = cy - silAtZ;
                }
              }
            }
          }
          if (maxExcess > 0) {
            const surfAtMid = sampleShoulderH(key, Math.abs(mx), mz);
            const maxDrop = Math.max(0, (my - hd) - (surfAtMid + 0.002));
            my -= Math.min(maxExcess, maxDrop);
          }
        }

        b.addBoxOnBone("chest", {
          x: mx,
          y: my,
          z: mz,
          w: strapW,
          h: boxH,
          d: segD,
          rx: segEuler.x,
          ry: segEuler.y,
          rz: segEuler.z,
          hex: "#3D5D8A"
        });
      }

      const sxBase = side * 0.105;
      /* 后肩带底部衔接后裤腰，避免侧面留缝 */
      b.addBoxOnBone("chest", { x: sxBase, y: -0.232, z: rearBridgeZ, w: 0.046, h: 0.048, d: rearBridgeD, hex: "#3D5D8A" });
      /* 胸前肩带铜扣（贴于围兜上沿与前肩带交汇处外表面） */
      b.addBoxOnBone("chest", { x: sxBase, y: 0.134, z: buckleZ, w: 0.036, h: 0.036, d: 0.022, hex: "#D4A857" });
    }
    return b.build();
  }

  // 1. jeans 牛仔裤（牛仔蓝 #496B96；r9x：腰部内收错开帽衫下摆消共面细竖线、裆部下延封底消露肤粉红贴片、同色深一档小腰扣 #355075）
  {
    const b = core.createBuilder("#496B96");
    b.addTorsoLoft([
      { y: 1.250, rx: 0.210, zF: 0.164, zB: -0.162, b0: "waist", w0: 1, hex: "#355075" },
      { y: 1.185, rx: 0.214, zF: 0.166, zB: -0.164, b0: "waist", w0: 1, hex: "#496B96" },
      { y: 1.110, rx: 0.220, zF: 0.168, zB: -0.168, b0: "waist", w0: 1, hex: "#496B96" },
      { y: 1.040, rx: 0.216, zF: 0.165, zB: -0.164, b0: "waist", w0: 1, hex: "#496B96" },
      { y: 1.022, rx: 0.230, zF: 0.174, zB: -0.176, b0: "waist", w0: 1, hex: "#496B96" },
      { y: 0.975, rx: 0.226, zF: 0.172, zB: -0.176, b0: "waist", w0: 1, hex: "#496B96" }
    ], { capTop: true, capBottom: true });
    for (const side of [1, -1]) {
      b.addLegLoft(side, [
        { bone: "thigh", ly: -0.01, rx: 0.128, rz: 0.152, ox: 0.004, oz: 0.002, w0: 0.72, blendWaist: true, hex: "#496B96" },
        { bone: "thigh", ly: -0.19, rx: 0.118, rz: 0.139, ox: 0.018, oz: 0.006, w0: 1, hex: "#496B96" },
        { bone: "thigh", ly: -0.442, rx: 0.108, rz: 0.126, ox: 0.043, oz: 0.004, w0: 0.5, hex: "#496B96" },
        { bone: "shin", ly: -0.18, rx: 0.101, rz: 0.117, ox: 0.016, oz: -0.007, w0: 1, hex: "#496B96" },
        { bone: "shin", ly: -0.35, rx: 0.094, rz: 0.108, ox: 0.028, oz: -0.005, w0: 1, hex: "#698DB8" },
        { bone: "shin", ly: -0.42, rx: 0.094 * 0.96, rz: 0.108 * 0.96, ox: 0.031, oz: -0.004, w0: 1, hex: "#698DB8" }
      ]);
    }
    b.addBoxOnBone("waist", { x: 0, y: 0.155, z: 0.164, w: 0.058, h: 0.040, d: 0.012, hex: "#355075" });
    out.jeans = b.build();
  }

  // 2. pants_cargo 工装裤（墨绿 #3D5A47）
  {
    const b = core.createBuilder("#3D5A47");
    addPelvis(b, "#3D5A47", "#2B4234", 1.24);
    addStandardLegs(b, { hex: "#3D5A47", cuffHex: "#2F4738", rxThigh: 0.136, rzThigh: 0.158, rxKnee: 0.118, rzKnee: 0.136, rxAnkle: 0.102, rzAnkle: 0.114 });
    for (const side of [1, -1]) {
      const th = side > 0 ? "thighL" : "thighR";
      b.addBoxOnBone(th, { x: side * 0.135, y: -0.22, z: 0.01, w: 0.056, h: 0.16, d: 0.125, hex: "#2F4738" });
      b.addBoxOnBone(th, { x: side * 0.145, y: -0.155, z: 0.01, w: 0.048, h: 0.04, d: 0.13, hex: "#4E7059" });
    }
    out.pants_cargo = b.build();
  }

  // 3. pants_sweat 运动裤（中灰 #8B939C，青绿侧条严格贴合裤腿外侧面与骨骼权重）
  {
    const b = core.createBuilder("#8B939C");
    addPelvis(b, "#8B939C", "#707882", 1.24);
    addStandardLegs(b, { hex: "#8B939C", cuffHex: "#69717B", rxThigh: 0.134, rzThigh: 0.156, rxKnee: 0.114, rzKnee: 0.132, rxAnkle: 0.082, rzAnkle: 0.094 });

    const waistIdx = core.boneIndex.waist;
    const stripeSpecs = [
      { bone: "thigh", ly: 0.00,  rx: 0.134, ox: 0.004, oz: 0.002, w0: 0.72, blendWaist: true },
      { bone: "thigh", ly: -0.19, rx: 0.124, ox: 0.018, oz: 0.006, w0: 1 },
      { bone: "thigh", ly: -0.442, rx: 0.114, ox: 0.043, oz: 0.004, w0: 0.5 },
      { bone: "shin",  ly: -0.18, rx: 0.098, ox: 0.016, oz: -0.007, w0: 1 },
      { bone: "shin",  ly: -0.35, rx: 0.082, ox: 0.028, oz: -0.005, w0: 1 }
    ];
    for (const side of [1, -1]) {
      const thName = side > 0 ? "thighL" : "thighR";
      const shName = side > 0 ? "shinL" : "shinR";
      const thIdx = core.boneIndex[thName];
      const shIdx = core.boneIndex[shName];
      const rings = stripeSpecs.map((sp) => {
        const bName = sp.bone === "shin" ? shName : thName;
        const b0 = sp.bone === "shin" ? shIdx : thIdx;
        const b1 = sp.blendWaist ? waistIdx : (sp.bone === "shin" ? thIdx : shIdx);
        const w0 = sp.w0;
        const w1 = 1 - w0;
        const xOut = side * (sp.ox + sp.rx + 0.004);
        const xIn = side * (sp.ox + sp.rx - 0.006);
        const zF = sp.oz + 0.022;
        const zB = sp.oz - 0.022;
        const pts = side > 0
          ? [[xOut, zF], [xOut, zB], [xIn, zB], [xIn, zF]]
          : [[xOut, zB], [xOut, zF], [xIn, zF], [xIn, zB]];
        return pts.map(([lx, lz]) => ({
          p: core.toBindWorld(bName, lx, sp.ly, lz),
          b0, w0, b1, w1
        }));
      });
      b.loftRings(rings, { flip: true, colorHex: "#52C1BD" });
    }

    b.addBoxOnBone("waist", { x: 0.035, y: 0.12, z: 0.175, w: 0.014, h: 0.09, d: 0.014, hex: "#F4F6F8" });
    b.addBoxOnBone("waist", { x: -0.035, y: 0.12, z: 0.175, w: 0.014, h: 0.09, d: 0.014, hex: "#F4F6F8" });
    out.pants_sweat = b.build();
  }

  // 4. pants_wide 阔腿裤（卡其 #C2AD8E；裆部与大腿内侧完整包裹不露肤，大腿中段以下分腿外扩，膝下至踝保留清晰空隙）
  {
    const b = core.createBuilder("#C2AD8E");
    addPelvis(b, "#C2AD8E", "#A69072", 1.25);
    for (const side of [1, -1]) {
      b.addLegLoft(side, [
        { bone: "thigh", ly: 0.01,   rx: 0.138, rz: 0.162, ox: 0.004, oz: 0.002, w0: 0.72, blendWaist: true, hex: "#C2AD8E" },
        { bone: "thigh", ly: -0.19,  rx: 0.134, rz: 0.156, ox: 0.018, oz: 0.005, w0: 1, hex: "#C2AD8E" },
        { bone: "thigh", ly: -0.442, rx: 0.132, rz: 0.156, ox: 0.034, oz: 0.004, w0: 0.5, hex: "#C2AD8E" },
        { bone: "shin",  ly: -0.16,  rx: 0.146, rz: 0.166, ox: 0.032, oz: -0.005, w0: 1, hex: "#C2AD8E" },
        { bone: "shin",  ly: -0.34,  rx: 0.162, rz: 0.178, ox: 0.050, oz: -0.004, w0: 1, hex: "#C2AD8E" },
        { bone: "shin",  ly: -0.45,  rx: 0.170, rz: 0.184, ox: 0.058, oz: -0.004, w0: 1, hex: "#B09A7A" }
      ]);
    }
    out.pants_wide = b.build();
  }

  // 5. pants_shorts 短裤（橄榄 #6D7B52）
  {
    const b = core.createBuilder("#6D7B52");
    addPelvis(b, "#6D7B52", "#54613E", 1.24);
    for (const side of [1, -1]) {
      b.addLegLoft(side, [
        { bone: "thigh", ly: 0.01, rx: 0.132, rz: 0.156, ox: 0.004, oz: 0.002, w0: 0.72, blendWaist: true, hex: "#6D7B52" },
        { bone: "thigh", ly: -0.20, rx: 0.126, rz: 0.148, ox: 0.020, oz: 0.006, w0: 1, hex: "#6D7B52" },
        { bone: "thigh", ly: -0.36, rx: 0.122, rz: 0.142, ox: 0.034, oz: 0.005, w0: 1, hex: "#586642" },
        { bone: "thigh", ly: -0.40, rx: 0.120, rz: 0.140, ox: 0.038, oz: 0.004, w0: 1, hex: "#586642" }
      ]);
    }
    out.pants_shorts = b.build();
  }

  // 6. pants_chinos 休闲裤（米驼 #BFA07A）
  {
    const b = core.createBuilder("#BFA07A");
    addPelvis(b, "#BFA07A", "#6D4F35", 1.24);
    addStandardLegs(b, { hex: "#BFA07A", rxThigh: 0.126, rzThigh: 0.150, rxKnee: 0.106, rzKnee: 0.124, rxAnkle: 0.090, rzAnkle: 0.104 });
    b.addBoxOnBone("waist", { x: 0, y: 0.15, z: 0.174, w: 0.056, h: 0.044, d: 0.02, hex: "#D6B77A" });
    out.pants_chinos = b.build();
  }

  // 7. pants_jogger 束脚裤（深藏青 #2F3F5C）
  {
    const b = core.createBuilder("#2F3F5C");
    addPelvis(b, "#2F3F5C", "#222E44", 1.24);
    for (const side of [1, -1]) {
      b.addLegLoft(side, [
        { bone: "thigh", ly: 0.01, rx: 0.138, rz: 0.160, ox: 0.004, oz: 0.002, w0: 0.72, blendWaist: true, hex: "#2F3F5C" },
        { bone: "thigh", ly: -0.20, rx: 0.132, rz: 0.152, ox: 0.018, oz: 0.006, w0: 1, hex: "#2F3F5C" },
        { bone: "thigh", ly: -0.442, rx: 0.112, rz: 0.130, ox: 0.043, oz: 0.004, w0: 0.5, hex: "#2F3F5C" },
        { bone: "shin", ly: -0.22, rx: 0.104, rz: 0.118, ox: 0.018, oz: -0.006, w0: 1, hex: "#2F3F5C" },
        { bone: "shin", ly: -0.33, rx: 0.072, rz: 0.084, ox: 0.028, oz: -0.005, w0: 1, hex: "#1E293D" },
        { bone: "shin", ly: -0.43, rx: 0.068, rz: 0.080, ox: 0.031, oz: -0.004, w0: 1, hex: "#1E293D" }
      ]);
    }
    out.pants_jogger = b.build();
  }

  // 8. pants_overalls 背带裤（r9r：默认 hoodie 变体占位，其余 10 款上衣变体按需构建）
  out.pants_overalls = buildOverallsForTop("hoodie");

  // 9. pants_suit 西裤（炭灰 #444B56）
  {
    const b = core.createBuilder("#444B56");
    addPelvis(b, "#444B56", "#2B3038", 1.25);
    addStandardLegs(b, { hex: "#444B56", rxThigh: 0.122, rzThigh: 0.146, rxKnee: 0.102, rzKnee: 0.120, rxAnkle: 0.088, rzAnkle: 0.102 });
    b.addBoxOnBone("waist", { x: 0, y: 0.16, z: 0.172, w: 0.052, h: 0.04, d: 0.018, hex: "#BFC8D4" });
    out.pants_suit = b.build();
  }

  // 10. pants_flare 喇叭裤（深棕 #6A4B3C）
  {
    const b = core.createBuilder("#6A4B3C");
    addPelvis(b, "#6A4B3C", "#4E362A", 1.25);
    for (const side of [1, -1]) {
      b.addLegLoft(side, [
        { bone: "thigh", ly: 0.01, rx: 0.122, rz: 0.146, ox: 0.004, oz: 0.002, w0: 0.72, blendWaist: true, hex: "#6A4B3C" },
        { bone: "thigh", ly: -0.20, rx: 0.110, rz: 0.132, ox: 0.018, oz: 0.006, w0: 1, hex: "#6A4B3C" },
        { bone: "thigh", ly: -0.442, rx: 0.098, rz: 0.118, ox: 0.043, oz: 0.004, w0: 0.5, hex: "#6A4B3C" },
        { bone: "shin", ly: -0.18, rx: 0.114, rz: 0.132, ox: 0.016, oz: -0.006, w0: 1, hex: "#6A4B3C" },
        { bone: "shin", ly: -0.34, rx: 0.146, rz: 0.156, ox: 0.026, oz: -0.005, w0: 1, hex: "#5A3E31" },
        { bone: "shin", ly: -0.45, rx: 0.168, rz: 0.174, ox: 0.031, oz: -0.004, w0: 1, hex: "#5A3E31" }
      ]);
    }
    out.pants_flare = b.build();
  }

  // 11. pants_cord 灯芯绒裤（焦糖 #B47442）
  {
    const b = core.createBuilder("#B47442");
    addPelvis(b, "#B47442", "#84502A", 1.24);
    addStandardLegs(b, { hex: "#B47442", cuffHex: "#8C562D", rxThigh: 0.132, rzThigh: 0.156, rxKnee: 0.116, rzKnee: 0.134, rxAnkle: 0.104, rzAnkle: 0.118 });
    out.pants_cord = b.build();
  }

  // ===== 5 件 3D 配饰 =====

  // 12. cap 棒球帽（完整圆顶帽冠罩过头发，下沿半宽 >= 0.180，前伸红帽舌+顶扣+后调节扣）
  {
    const b = core.createBuilder("#4BB4B0");
    b.addCylinderOnBone("head", { x: 0, y: 0.244, z: -0.004, rxTop: 0.180, rzTop: 0.172, rxBot: 0.192, rzBot: 0.182, h: 0.064, segs: 10, hex: "#3F9E9A" });
    b.addCylinderOnBone("head", { x: 0, y: 0.296, z: -0.004, rxTop: 0.142, rzTop: 0.136, rxBot: 0.180, rzBot: 0.172, h: 0.052, segs: 10, hex: "#4BB4B0" });
    b.addCylinderOnBone("head", { x: 0, y: 0.338, z: -0.004, rxTop: 0.072, rzTop: 0.068, rxBot: 0.142, rzBot: 0.136, h: 0.036, segs: 10, hex: "#5BC7C2" });
    b.addCylinderOnBone("head", { x: 0, y: 0.364, z: -0.004, rxTop: 0.024, rzTop: 0.024, rxBot: 0.028, rzBot: 0.028, h: 0.018, segs: 8, hex: "#E71C54" });
    b.addBoxOnBone("head", { x: 0, y: 0.216, z: 0.212, w: 0.284, h: 0.024, d: 0.145, rx: 0.11, hex: "#E71C54" });
    b.addBoxOnBone("head", { x: 0, y: 0.206, z: 0.280, w: 0.220, h: 0.016, d: 0.052, rx: 0.16, hex: "#D1184B" });
    b.addBoxOnBone("head", { x: 0, y: 0.258, z: 0.176, w: 0.112, h: 0.044, d: 0.020, rx: -0.12, hex: "#F6F7F8" });
    b.addBoxOnBone("head", { x: 0, y: 0.260, z: 0.186, w: 0.028, h: 0.028, d: 0.009, rx: -0.12, rz: 0.785, hex: "#E71C54" });
    b.addBoxOnBone("head", { x: 0, y: 0.228, z: -0.178, w: 0.104, h: 0.024, d: 0.018, hex: "#2A3442" });
    b.addBoxOnBone("head", { x: 0, y: 0.228, z: -0.186, w: 0.030, h: 0.028, d: 0.014, hex: "#E71C54" });
    out.cap = b.build();
  }

  // 13. glasses 圆框眼镜
  {
    const b = core.createBuilder("#26324A");
    const ez = 0.146, ey = 0.159, r = 0.052, t = 0.012;
    for (const side of [1, -1]) {
      const cx = side * 0.058;
      b.addBoxOnBone("head", { x: cx, y: ey + r, z: ez, w: r * 2.05, h: t, d: 0.014, hex: "#26324A" });
      b.addBoxOnBone("head", { x: cx, y: ey - r, z: ez, w: r * 2.05, h: t, d: 0.014, hex: "#26324A" });
      b.addBoxOnBone("head", { x: cx + r, y: ey, z: ez, w: t, h: r * 2.05, d: 0.014, hex: "#26324A" });
      b.addBoxOnBone("head", { x: cx - r, y: ey, z: ez, w: t, h: r * 2.05, d: 0.014, hex: "#26324A" });
      b.addBoxOnBone("head", { x: side * 0.132, y: ey + 0.008, z: 0.055, w: 0.012, h: 0.014, d: 0.19, hex: "#26324A" });
    }
    b.addBoxOnBone("head", { x: 0, y: ey + 0.01, z: ez, w: 0.034, h: 0.012, d: 0.014, hex: "#52C1BD" });
    out.glasses = b.build();
  }

  // 14. sneakers 运动鞋
  {
    const b = core.createBuilder("#EBF1F5");
    for (const footName of ["footL", "footR"]) {
      b.addBoxOnBone(footName, { x: 0, y: -0.095, z: 0.062, w: 0.142, h: 0.030, d: 0.285, hex: "#52C1BD" });
      b.addBoxOnBone(footName, { x: 0, y: -0.068, z: 0.062, w: 0.138, h: 0.030, d: 0.278, hex: "#FFFFFF" });
      b.addBoxOnBone(footName, { x: 0, y: -0.025, z: 0.028, w: 0.132, h: 0.072, d: 0.185, hex: "#EBF1F5" });
      b.addBoxOnBone(footName, { x: 0, y: -0.005, z: -0.026, w: 0.136, h: 0.095, d: 0.095, hex: "#E71C54" });
      b.addBoxOnBone(footName, { x: 0, y: -0.038, z: 0.145, w: 0.126, h: 0.048, d: 0.095, hex: "#E71C54" });
      b.addBoxOnBone(footName, { x: 0.068, y: -0.026, z: 0.045, w: 0.012, h: 0.028, d: 0.10, hex: "#52C1BD" });
      b.addBoxOnBone(footName, { x: -0.068, y: -0.026, z: 0.045, w: 0.012, h: 0.028, d: 0.10, hex: "#52C1BD" });
    }
    out.sneakers = b.build();
  }

  // 15. scarf 针织围巾（低饱和砖红 #B86A60 + 雾青 #7FA39C 双色条纹）
  {
    const b = core.createBuilder("#B86A60");
    b.addCylinderOnBone("chest", { x: 0, y: 0.34, z: 0.004, rxTop: 0.168, rzTop: 0.155, rxBot: 0.184, rzBot: 0.170, h: 0.092, segs: 12, hex: "#B86A60" });
    b.addCylinderOnBone("chest", { x: 0, y: 0.326, z: 0.004, rxTop: 0.178, rzTop: 0.164, rxBot: 0.186, rzBot: 0.172, h: 0.028, segs: 12, hex: "#7FA39C" });
    b.addBoxOnBone("chest", { x: 0.072, y: 0.13, z: 0.194, w: 0.088, h: 0.28, d: 0.034, rz: 0.08, hex: "#B86A60" });
    b.addBoxOnBone("chest", { x: 0.084, y: 0.02, z: 0.198, w: 0.088, h: 0.045, d: 0.036, rz: 0.08, hex: "#7FA39C" });
    b.addBoxOnBone("chest", { x: -0.058, y: 0.18, z: 0.188, w: 0.076, h: 0.18, d: 0.030, rz: -0.1, hex: "#9A554C" });
    out.scarf = b.build();
  }

  // 16. hair 短发
  {
    const b = core.createBuilder("#3E364A");
    b.addCylinderOnBone("head", { x: 0, y: 0.268, z: -0.012, rxTop: 0.125, rzTop: 0.112, rxBot: 0.152, rzBot: 0.136, h: 0.092, segs: 10, hex: "#3E364A" });
    b.addCylinderOnBone("head", { x: 0, y: 0.312, z: -0.008, rxTop: 0.072, rzTop: 0.068, rxBot: 0.125, rzBot: 0.112, h: 0.044, segs: 10, hex: "#4D445C" });
    b.addBoxOnBone("head", { x: 0, y: 0.18, z: -0.115, w: 0.24, h: 0.17, d: 0.075, hex: "#352E40" });
    b.addBoxOnBone("head", { x: 0.136, y: 0.19, z: -0.02, w: 0.045, h: 0.13, d: 0.12, hex: "#3E364A" });
    b.addBoxOnBone("head", { x: -0.136, y: 0.19, z: -0.02, w: 0.045, h: 0.13, d: 0.12, hex: "#3E364A" });
    b.addBoxOnBone("head", { x: -0.055, y: 0.238, z: 0.116, w: 0.11, h: 0.052, d: 0.048, rz: -0.22, hex: "#4D445C" });
    b.addBoxOnBone("head", { x: 0.062, y: 0.242, z: 0.112, w: 0.095, h: 0.046, d: 0.044, rz: 0.18, hex: "#4D445C" });
    out.hair = b.build();
  }

  return { out, buildOverallsForTop };
}

export function createGarments(THREE, figure) {
  const core = createGarmentCore(THREE, figure);
  const { out: bottomsAndAcc, buildOverallsForTop } = buildBottomsAndAccessories(THREE, core);
  const allGarments = Object.assign(
    {},
    buildTopGarments(core),
    bottomsAndAcc
  );

  /* r9r：背带裤按上衣键懒加载变体表（默认 hoodie 复用 allGarments.pants_overalls） */
  const overallsVariants = {
    hoodie: allGarments.pants_overalls
  };
  let lastContrast = 1;

  function getOverallsVariant(topKey) {
    const resolved = OVERALLS_SURF.R[topKey] ? topKey : "hoodie";
    if (!overallsVariants[resolved]) {
      const rec = buildOverallsForTop(resolved);
      if (lastContrast !== 1) rec.updateContrast(lastContrast);
      overallsVariants[resolved] = rec;
    }
    return overallsVariants[resolved];
  }

  function hideAllOveralls() {
    for (const rec of Object.values(overallsVariants)) {
      if (rec && rec.mesh) rec.mesh.visible = false;
    }
  }

  const worn = {};

  if (typeof figure.onFacetChange === "function") {
    figure.onFacetChange((contrast) => {
      lastContrast = contrast;
      for (const rec of Object.values(allGarments)) {
        rec.updateContrast(contrast);
      }
      for (const rec of Object.values(overallsVariants)) {
        if (rec !== allGarments.pants_overalls) {
          rec.updateContrast(contrast);
        }
      }
    });
  }

  function wear(slot, key) {
    const prevKey = worn[slot];
    if (slot === "bottom") {
      if (prevKey === "pants_overalls") {
        hideAllOveralls();
      } else if (prevKey && allGarments[prevKey]) {
        allGarments[prevKey].mesh.visible = false;
      }

      if (key === "pants_overalls") {
        const rec = getOverallsVariant(worn.top);
        rec.mesh.visible = true;
        worn.bottom = "pants_overalls";
      } else if (key && allGarments[key]) {
        allGarments[key].mesh.visible = true;
        worn.bottom = key;
      } else {
        delete worn.bottom;
      }
      figure.renderNow();
      return worn[slot] || null;
    }

    if (prevKey && allGarments[prevKey]) {
      allGarments[prevKey].mesh.visible = false;
    }
    if (key && allGarments[key]) {
      allGarments[key].mesh.visible = true;
      worn[slot] = key;
    } else {
      delete worn[slot];
    }

    /* 换上衣时若当前正穿背带裤，同步切换至新上衣对应的贴合变体 */
    if (slot === "top" && worn.bottom === "pants_overalls") {
      hideAllOveralls();
      const rec = getOverallsVariant(worn.top);
      rec.mesh.visible = true;
    }

    figure.renderNow();
    return worn[slot] || null;
  }

  function clear() {
    hideAllOveralls();
    for (const slot of Object.keys(worn)) {
      const k = worn[slot];
      if (k && allGarments[k]) allGarments[k].mesh.visible = false;
      delete worn[slot];
    }
    figure.renderNow();
  }

  return {
    wear,
    clear,
    keys: Object.keys(allGarments),
    getWorn: () => Object.assign({}, worn)
  };
}
