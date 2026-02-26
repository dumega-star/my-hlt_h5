import React from 'react';

const Profile: React.FC = () => {
    return (
        <div className="page page-profile">
            <header className="page-header">
                <div className="title">企业/个人中心</div>
                <div className="subtitle">子账户与权限 · 常用旅客 · 操作日志</div>
            </header>
            <section className="profile-cards">
                <div className="profile-card">
                    <div className="label">子账户与权限管理</div>
                    <div className="desc">为操作员分配子账户或调整信用额度</div>
                </div>
                <div className="profile-card">
                    <div className="label">常用客户/旅客库</div>
                    <div className="desc">快速管理和选择高频乘机人</div>
                </div>
                <div className="profile-card">
                    <div className="label">个人业绩与操作日志</div>
                    <div className="desc">清晰记录每次操作与结果</div>
                </div>
                <div className="profile-card">
                    <div className="label">设置与客服</div>
                    <div className="desc">二次验证、风险提醒与在线客服</div>
                </div>
            </section>
        </div>
    );
};

export default Profile;
