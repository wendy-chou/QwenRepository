import React, { useState, useEffect } from 'react';
import { ConfigProvider, Card, Row, Col, Statistic, Progress, Table, Tag, Timeline, Button, Space, Tooltip } from 'antd';
import { 
  RiseOutlined, 
  FallOutlined, 
  ClockCircleOutlined, 
  CheckCircleOutlined, 
  ThunderboltOutlined, 
  EnvironmentOutlined,
  BellOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  DashboardOutlined,
  FileTextOutlined,
  SearchOutlined,
  SettingOutlined
} from '@ant-design/icons';
import ReactECharts from 'echarts-for-react';
import dayjs from 'dayjs';
import './App.css';

// Mock data generators
const generateMetricsData = () => ({
  totalEvents: Math.floor(Math.random() * 500) + 800,
  avgHandlingTime: Math.floor(Math.random() * 120) + 60,
  completionRate: (Math.random() * 30 + 65).toFixed(1),
  aiDispatchRate: (Math.random() * 40 + 50).toFixed(1),
  highRiskAreas: Math.floor(Math.random() * 8) + 3,
  warningEvents: Math.floor(Math.random() * 20) + 5,
});

const generateRegionData = () => {
  const regions = ['东区', '西区', '南区', '北区', '中区', '开发区', '高新区', '保税区'];
  return regions.map((name, index) => ({
    id: index + 1,
    name,
    count: Math.floor(Math.random() * 200) + 20,
    trend: Math.random() > 0.5 ? 'up' : 'down',
    change: (Math.random() * 30).toFixed(1),
    riskLevel: Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low',
  })).sort((a, b) => b.count - a.count);
};

const generateTimeSlotData = () => {
  const slots = [];
  for (let i = 0; i < 24; i++) {
    slots.push({
      hour: `${i.toString().padStart(2, '0')}:00`,
      count: Math.floor(Math.random() * 100) + 10,
      predicted: Math.floor(Math.random() * 100) + 10,
    });
  }
  return slots;
};

const generateFlowData = () => [
  { stage: '发现', count: 1280, conversion: 100, duration: '-', color: '#1890FF' },
  { stage: '立案', count: 1156, conversion: 90.3, duration: '2.5min', color: '#13C2C2' },
  { stage: '派遣', count: 1098, conversion: 95.0, duration: '5.2min', color: '#FAAD14' },
  { stage: '处置', count: 987, conversion: 89.9, duration: '45min', color: '#722ED1' },
  { stage: '结案归档', count: 945, conversion: 95.7, duration: '8min', color: '#52C41A' },
];

const generateRecentEvents = () => {
  const types = ['占道经营', '垃圾暴露', '车辆违停', '井盖缺失', '噪音扰民', '乱贴广告'];
  const statuses = ['待处置', '处置中', '待核查', '已结案'];
  const events = [];
  for (let i = 0; i < 8; i++) {
    events.push({
      key: i,
      id: `EVENT-${2024000 + i}`,
      type: types[Math.floor(Math.random() * types.length)],
      location: ['东区中山路', '西区人民广场', '南区科技园', '北区工业园'][Math.floor(Math.random() * 4)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      time: dayjs().subtract(Math.floor(Math.random() * 120), 'minute').format('HH:mm:ss'),
      aiAssisted: Math.random() > 0.3,
    });
  }
  return events;
};

const generateAIReport = () => ({
  highlights: [
    '东区占道经营事件下降 32%，治理效果显著',
    '智能派单准确率提升至 91%，处置效率提高 25%',
  ],
  risks: [
    '西区晚高峰（17:00-19:00）事件量预测上升 18%',
    '南区工业园区需增派 2 组巡查人员',
  ],
  suggestions: [
    '针对"共享单车淤积"高发区域，试点电子围栏 + 信用扣分联动机制',
    '建议优化北区夜间巡查路线，覆盖 3 个新增高风险点',
  ],
});

const Dashboard = () => {
  const [metrics, setMetrics] = useState(generateMetricsData());
  const [regionData] = useState(generateRegionData());
  const [timeSlotData] = useState(generateTimeSlotData());
  const [flowData] = useState(generateFlowData());
  const [recentEvents] = useState(generateRecentEvents());
  const [aiReport] = useState(generateAIReport());
  const [currentTime, setCurrentTime] = useState(dayjs());

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(dayjs());
      // Refresh metrics every 30 seconds
      if (Math.random() > 0.7) {
        setMetrics(generateMetricsData());
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Metric cards configuration
  const metricCards = [
    {
      title: '今日事件总量',
      value: metrics.totalEvents,
      suffix: '件',
      trend: metrics.totalEvents > 900 ? 'up' : 'down',
      trendValue: 12.5,
      icon: <ThunderboltOutlined />,
      color: '#1890FF',
      aiTip: '异常波动自动预警：较昨日同期 +12.5%',
    },
    {
      title: '平均处置时长',
      value: metrics.avgHandlingTime,
      suffix: '分钟',
      trend: 'down',
      trendValue: 8.3,
      icon: <ClockCircleOutlined />,
      color: '#FAAD14',
      aiTip: '预测超时风险：当前 3 件事件可能超时',
    },
    {
      title: '结案率',
      value: metrics.completionRate,
      suffix: '%',
      trend: 'up',
      trendValue: 5.2,
      icon: <CheckCircleOutlined />,
      color: '#52C41A',
      aiTip: '智能识别卡点：派遣环节平均耗时增加',
    },
    {
      title: '智能派单率',
      value: metrics.aiDispatchRate,
      suffix: '%',
      trend: 'up',
      trendValue: 15.8,
      icon: <ThunderboltOutlined />,
      color: '#722ED1',
      aiTip: '模型持续优化中，准确率 91.2%',
    },
    {
      title: '高发区域数',
      value: metrics.highRiskAreas,
      suffix: '个',
      trend: 'down',
      trendValue: 2.1,
      icon: <EnvironmentOutlined />,
      color: '#13C2C2',
      aiTip: '动态阈值自适应调整中',
    },
    {
      title: '预警事件数',
      value: metrics.warningEvents,
      suffix: '件',
      trend: 'up',
      trendValue: 3.5,
      icon: <BellOutlined />,
      color: '#F5222D',
      aiTip: '高风险概率事件，建议优先处置',
    },
  ];

  // Region heatmap chart option
  const regionChartOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: 'rgba(13, 26, 51, 0.9)',
      borderColor: '#1890FF',
      textStyle: { color: '#fff' },
    },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
    xAxis: {
      type: 'category',
      data: regionData.map(r => r.name),
      axisLabel: { color: 'rgba(255,255,255,0.7)', rotate: 30 },
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: 'rgba(255,255,255,0.7)' },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
    },
    series: [
      {
        name: '事件数量',
        type: 'bar',
        barWidth: '50%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#1890FF' },
            { offset: 1, color: 'rgba(24, 144, 255, 0.3)' },
          ]),
          borderRadius: [4, 4, 0, 0],
        },
        data: regionData.map(r => r.count),
        label: {
          show: true,
          position: 'top',
          color: '#fff',
          fontSize: 12,
        },
      },
    ],
  };

  // Time slot trend chart option
  const timeSlotChartOption = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(13, 26, 51, 0.9)',
      borderColor: '#1890FF',
      textStyle: { color: '#fff' },
    },
    legend: {
      data: ['实际发生', 'AI 预测'],
      textStyle: { color: 'rgba(255,255,255,0.7)' },
      bottom: 0,
    },
    grid: { left: '3%', right: '4%', bottom: '15%', top: '10%', containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: timeSlotData.map(t => t.hour),
      axisLabel: { 
        color: 'rgba(255,255,255,0.7)',
        interval: 3,
        rotate: 45,
      },
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: 'rgba(255,255,255,0.7)' },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
    },
    series: [
      {
        name: '实际发生',
        type: 'line',
        smooth: true,
        itemStyle: { color: '#1890FF' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(24, 144, 255, 0.5)' },
            { offset: 1, color: 'rgba(24, 144, 255, 0.05)' },
          ]),
        },
        data: timeSlotData.map(t => t.count),
      },
      {
        name: 'AI 预测',
        type: 'line',
        smooth: true,
        itemStyle: { color: '#FAAD14' },
        lineStyle: { type: 'dashed' },
        data: timeSlotData.map(t => t.predicted),
      },
    ],
  };

  // Flow funnel chart option
  const flowChartOption = {
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(13, 26, 51, 0.9)',
      borderColor: '#1890FF',
      textStyle: { color: '#fff' },
      formatter: '{b}: {c}件<br/>转化率：{d}%',
    },
    series: [
      {
        name: '事件流程',
        type: 'funnel',
        left: '10%',
        top: 20,
        bottom: 20,
        width: '80%',
        min: 0,
        max: 1500,
        minSize: '0%',
        maxSize: '100%',
        sort: 'descending',
        gap: 2,
        label: {
          show: true,
          position: 'inside',
          color: '#fff',
          fontSize: 14,
          formatter: '{b}\n{c}件',
        },
        itemStyle: {
          borderColor: '#fff',
          borderWidth: 1,
        },
        data: flowData.map((item, index) => ({
          value: item.count,
          name: item.stage,
          itemStyle: { color: item.color },
        })),
      },
    ],
  };

  // Event table columns
  const eventColumns = [
    {
      title: '事件 ID',
      dataIndex: 'id',
      key: 'id',
      width: 120,
      render: (text) => <span style={{ color: '#1890FF', fontFamily: 'monospace' }}>{text}</span>,
    },
    {
      title: '事件类型',
      dataIndex: 'type',
      key: 'type',
      width: 100,
    },
    {
      title: '位置',
      dataIndex: 'location',
      key: 'location',
      width: 140,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 90,
      render: (status) => {
        const colorMap = {
          '待处置': '#F5222D',
          '处置中': '#FAAD14',
          '待核查': '#1890FF',
          '已结案': '#52C41A',
        };
        return <Tag color={colorMap[status]}>{status}</Tag>;
      },
    },
    {
      title: '发生时间',
      dataIndex: 'time',
      key: 'time',
      width: 90,
    },
    {
      title: 'AI 辅助',
      dataIndex: 'aiAssisted',
      key: 'aiAssisted',
      width: 80,
      render: (assisted) => assisted ? (
        <Tag color="#722ED1" icon={<ThunderboltOutlined />}>智能</Tag>
      ) : (
        <Tag color="default">人工</Tag>
      ),
    },
  ];

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <DashboardOutlined className="header-icon" />
          <h1 className="header-title">AI+ 运行管理服务平台可视化展示系统</h1>
        </div>
        <div className="header-right">
          <Space size="large">
            <div className="current-time">
              <ClockCircleOutlined />
              <span>{currentTime.format('YYYY 年 MM 月 DD 日 HH:mm:ss')}</span>
            </div>
            <Button type="primary" icon={<FileTextOutlined />}>
              智能报告
            </Button>
            <Button icon={<SettingOutlined />}>
              配置管理
            </Button>
          </Space>
        </div>
      </header>

      {/* Core Metrics Cards */}
      <section className="metrics-section">
        <Row gutter={[16, 16]}>
          {metricCards.map((card, index) => (
            <Col span={4} key={index}>
              <Tooltip title={card.aiTip} placement="top">
                <Card className="metric-card" hoverable>
                  <div className="metric-card-content">
                    <div className="metric-icon" style={{ color: card.color }}>
                      {card.icon}
                    </div>
                    <div className="metric-info">
                      <div className="metric-value-wrapper">
                        <span className="metric-value" style={{ color: card.color }}>
                          {card.value}
                        </span>
                        <span className="metric-suffix">{card.suffix}</span>
                      </div>
                      <div className="metric-label">{card.title}</div>
                      <div className={`metric-trend ${card.trend === 'up' ? 'trend-up' : 'trend-down'}`}>
                        {card.trend === 'up' ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                        <span>{card.trendValue}%</span>
                        <span className="trend-text">同比</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </Tooltip>
            </Col>
          ))}
        </Row>
      </section>

      {/* Main Content Area */}
      <section className="main-content">
        <Row gutter={[16, 16]}>
          {/* Left: Region Analysis */}
          <Col span={6}>
            <Card className="analysis-card" title={<><EnvironmentOutlined /> 区域高发事件分析</>}>
              <ReactECharts option={regionChartOption} style={{ height: 300 }} />
              <div className="region-list">
                <div className="section-subtitle">高发区域 TOP5</div>
                {regionData.slice(0, 5).map((region, index) => (
                  <div key={region.id} className="region-item">
                    <span className="region-rank">{index + 1}</span>
                    <span className="region-name">{region.name}</span>
                    <span className="region-count">{region.count}件</span>
                    <Tag 
                      color={region.riskLevel === 'high' ? 'red' : region.riskLevel === 'medium' ? 'orange' : 'green'}
                      className="region-tag"
                    >
                      {region.riskLevel === 'high' ? '高危' : region.riskLevel === 'medium' ? '中等' : '低危'}
                    </Tag>
                  </div>
                ))}
              </div>
            </Card>
          </Col>

          {/* Center: GIS Map Placeholder & Real-time Events */}
          <Col span={12}>
            <Card className="map-card" title={<><EnvironmentOutlined /> GIS 地图 + 事件实时动态</>}>
              <div className="map-placeholder">
                <div className="map-overlay">
                  <h3>🌐 智能地图可视化区域</h3>
                  <p>集成高德/百度地图 API</p>
                  <p>实时事件点位标注</p>
                  <p>热力图叠加显示</p>
                  <Space>
                    <Tag color="blue">摄像头识别</Tag>
                    <Tag color="green">12345 热线</Tag>
                    <Tag color="orange">巡查上报</Tag>
                    <Tag color="purple">AI 预测</Tag>
                  </Space>
                </div>
              </div>
              
              <div className="realtime-events">
                <div className="section-subtitle">
                  <Space>
                    <ThunderboltOutlined className="pulse-icon" />
                    <span>实时事件流转</span>
                  </Space>
                </div>
                <Table
                  columns={eventColumns}
                  dataSource={recentEvents}
                  pagination={false}
                  size="small"
                  scroll={{ y: 280 }}
                  className="event-table"
                />
              </div>
            </Card>
          </Col>

          {/* Right: Time Analysis */}
          <Col span={6}>
            <Card className="analysis-card" title={<><ClockCircleOutlined /> 高发时段分析与预测</>}>
              <ReactECharts option={timeSlotChartOption} style={{ height: 280 }} />
              
              <div className="ai-predictions">
                <div className="section-subtitle">
                  <ThunderboltOutlined />
                  <span>AI 智能预测</span>
                </div>
                <Timeline
                  items={[
                    {
                      color: '#FAAD14',
                      children: (
                        <div className="prediction-item">
                          <div className="prediction-time">17:00-19:00</div>
                          <div className="prediction-content">晚高峰事件量预计 +18%</div>
                          <Tag color="warning">重点关注</Tag>
                        </div>
                      ),
                    },
                    {
                      color: '#1890FF',
                      children: (
                        <div className="prediction-item">
                          <div className="prediction-time">明日 09:00-11:00</div>
                          <div className="prediction-content">常规巡查建议</div>
                          <Tag color="blue">正常</Tag>
                        </div>
                      ),
                    },
                    {
                      color: '#F5222D',
                      children: (
                        <div className="prediction-item">
                          <div className="prediction-time">本周趋势</div>
                          <div className="prediction-content">西区需增派 2 组人员</div>
                          <Tag color="error">资源调配</Tag>
                        </div>
                      ),
                    },
                  ]}
                />
              </div>
            </Card>
          </Col>
        </Row>
      </section>

      {/* Bottom: Flow Funnel & AI Report */}
      <section className="bottom-section">
        <Row gutter={[16, 16]}>
          <Col span={14}>
            <Card className="flow-card" title={<><DashboardOutlined /> 事件全流程漏斗</>}>
              <div className="flow-container">
                <div className="flow-chart">
                  <ReactECharts option={flowChartOption} style={{ height: 280 }} />
                </div>
                <div className="flow-stats">
                  {flowData.map((item, index) => (
                    <div key={item.stage} className="flow-stat-item">
                      <div className="flow-stat-stage">
                        <span className="stage-dot" style={{ background: item.color }}></span>
                        {item.stage}
                      </div>
                      <div className="flow-stat-details">
                        <span className="stat-count">{item.count}件</span>
                        {item.duration !== '-' && (
                          <span className="stat-duration">
                            <ClockCircleOutlined /> {item.duration}
                          </span>
                        )}
                        {index > 0 && (
                          <span className="stat-conversion">
                            转化率 {item.conversion}%
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </Col>

          <Col span={10}>
            <Card className="report-card" title={<><FileTextOutlined /> AI 智能分析报告摘要</>}>
              <div className="ai-report">
                <div className="report-section highlights">
                  <div className="section-header">
                    <CheckCircleOutlined className="success-icon" />
                    <span className="section-title-text">✅ 亮点成效</span>
                  </div>
                  <ul>
                    {aiReport.highlights.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="report-section risks">
                  <div className="section-header">
                    <BellOutlined className="warning-icon" />
                    <span className="section-title-text">⚠️ 风险预警</span>
                  </div>
                  <ul>
                    {aiReport.risks.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="report-section suggestions">
                  <div className="section-header">
                    <ThunderboltOutlined className="primary-icon" />
                    <span className="section-title-text">💡 智能建议</span>
                  </div>
                  <ul>
                    {aiReport.suggestions.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="report-footer">
                  <Space>
                    <Button type="primary" size="small">
                      生成完整周报
                    </Button>
                    <Button size="small">
                      导出 PDF
                    </Button>
                    <Button size="small">
                      分享链接
                    </Button>
                  </Space>
                  <span className="report-time">
                    数据更新时间：{currentTime.format('YYYY-MM-DD HH:mm')}
                  </span>
                </div>
              </div>
            </Card>
          </Col>
        </Row>
      </section>

      {/* Footer */}
      <footer className="dashboard-footer">
        <div className="footer-content">
          <span>AI+ 运行管理服务平台 © 2024</span>
          <Space split={<span>|</span>}>
            <span>技术支持：智能城市研究院</span>
            <span>数据更新频率：实时</span>
            <span>系统版本：v2.0.1</span>
          </Space>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
