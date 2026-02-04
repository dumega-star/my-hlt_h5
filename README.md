# B2B 航旅代理商移动工作台（携程风格）

基于 React + TypeScript 的移动端“工作台”点断页面，聚焦 B2B 航旅代理商核心场景：查票比价、极速预订、订单退改、钱包结算与企业中心。

## Project Structure

```
crm-webpage
├── src
│   ├── App.tsx
│   ├── index.tsx
│   ├── components
│   │   └── BottomNav.tsx
│   ├── pages
│   │   ├── Workbench.tsx
│   │   ├── Flights.tsx
│   │   ├── Orders.tsx
│   │   ├── Wallet.tsx
│   │   └── Profile.tsx
│   ├── services
│   │   ├── api.ts
│   │   └── mock.ts
│   ├── styles
│   │   └── main.css
│   ├── utils
│   │   └── helpers.ts
│   └── types
│       ├── customer.ts
│       ├── flight.ts
│       ├── order.ts
│       └── wallet.ts
├── public
│   └── index.html
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd crm-webpage
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## 运行

To start the development server, run:
```
npm install
npm start
```
默认以移动端布局展示，底部 tab 导航包含：工作台 / 机票 / 订单 / 钱包 / 我的。

## 功能亮点

- 工作台：KPI 看板（今日销售/利润/出票、余额）、快捷入口（查票/订单/退改/扫码收款）、待办提醒。
- 机票预订：多供应商并列报价、列表“订”按钮直达简化预订、常用乘机人一键选择、混合支付（预存款+信用）。
- 订单中心：强筛（状态）、订单详情操作“退票/改期/升舱”、费用预演（应收/航司扣费/代理利润）、进度跟踪。
- 钱包与结算：账户总览（预存款/信用/冻结）、资金流水（订单关联）、在线充值/开票/对账明细。
- 企业/个人中心：子账户与权限、常用旅客库、业绩/操作日志、设置与客服。

说明：当前版本使用前端 Mock 数据与简化流程，便于移动端点断演示。

## Features

- View and manage customer information.
- Responsive design for various devices.
- Easy integration with backend services for data management.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.