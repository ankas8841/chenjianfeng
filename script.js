// 数据存储管理
class DataStore {
    constructor() {
        this.customers = this.load('customers') || [];
        this.contacts = this.load('contacts') || [];
        this.opportunities = this.load('opportunities') || [];
        this.samples = this.load('samples') || [];
        this.shipments = this.load('shipments') || [];
        this.payments = this.load('payments') || [];
        this.initSampleData();
    }

    load(key) {
        const data = localStorage.getItem(`crm_${key}`);
        return data ? JSON.parse(data) : null;
    }

    save(key, data) {
        localStorage.setItem(`crm_${key}`, JSON.stringify(data));
    }

    initSampleData() {
        if (this.customers.length === 0) {
            this.customers = [
                {
                    id: this.generateId(),
                    name: '张三',
                    company: '科技有限公司',
                    logistics: '顺丰速运',
                    phone: '13800138000',
                    status: '活跃客户',
                    address: '北京市朝阳区',
                    notes: '重要客户',
                    createdAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    name: '李四',
                    company: '商贸公司',
                    logistics: '圆通速递',
                    phone: '13900139000',
                    status: '潜在客户',
                    address: '上海市浦东新区',
                    notes: '',
                    createdAt: new Date(Date.now() - 86400000).toISOString()
                }
            ];
            this.save('customers', this.customers);
        }
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // 客户操作
    getCustomers() {
        return this.customers;
    }

    getCustomerById(id) {
        return this.customers.find(c => c.id === id);
    }

    addCustomer(customer) {
        customer.id = this.generateId();
        customer.createdAt = new Date().toISOString();
        this.customers.push(customer);
        this.save('customers', this.customers);
        return customer;
    }

    updateCustomer(id, updatedData) {
        const index = this.customers.findIndex(c => c.id === id);
        if (index !== -1) {
            this.customers[index] = { ...this.customers[index], ...updatedData };
            this.save('customers', this.customers);
            return this.customers[index];
        }
        return null;
    }

    deleteCustomer(id) {
        this.customers = this.customers.filter(c => c.id !== id);
        this.contacts = this.contacts.filter(c => c.customerId !== id);
        this.opportunities = this.opportunities.filter(o => o.customerId !== id);
        this.save('customers', this.customers);
        this.save('contacts', this.contacts);
        this.save('opportunities', this.opportunities);
    }

    // 联系记录操作
    getContacts() {
        return this.contacts;
    }

    addContact(contact) {
        contact.id = this.generateId();
        contact.createdAt = new Date().toISOString();
        this.contacts.push(contact);
        this.save('contacts', this.contacts);
        return contact;
    }

    deleteContact(id) {
        this.contacts = this.contacts.filter(c => c.id !== id);
        this.save('contacts', this.contacts);
    }

    // 销售机会操作
    getOpportunities() {
        return this.opportunities;
    }

    addOpportunity(opportunity) {
        opportunity.id = this.generateId();
        opportunity.createdAt = new Date().toISOString();
        this.opportunities.push(opportunity);
        this.save('opportunities', this.opportunities);
        return opportunity;
    }

    updateOpportunity(id, updatedData) {
        const index = this.opportunities.findIndex(o => o.id === id);
        if (index !== -1) {
            this.opportunities[index] = { ...this.opportunities[index], ...updatedData };
            this.save('opportunities', this.opportunities);
            return this.opportunities[index];
        }
        return null;
    }

    deleteOpportunity(id) {
        this.opportunities = this.opportunities.filter(o => o.id !== id);
        this.save('opportunities', this.opportunities);
    }

    // 寄样操作
    getSamples() {
        return this.samples;
    }

    getSampleById(id) {
        return this.samples.find(s => s.id === id);
    }

    addSample(sample) {
        sample.id = this.generateId();
        sample.createdAt = new Date().toISOString();
        this.samples.push(sample);
        this.save('samples', this.samples);
        return sample;
    }

    updateSample(id, updatedData) {
        const index = this.samples.findIndex(s => s.id === id);
        if (index !== -1) {
            this.samples[index] = { ...this.samples[index], ...updatedData };
            this.save('samples', this.samples);
            return this.samples[index];
        }
        return null;
    }

    deleteSample(id) {
        this.samples = this.samples.filter(s => s.id !== id);
        this.save('samples', this.samples);
    }

    // 发货操作
    getShipments() {
        return this.shipments;
    }

    getShipmentById(id) {
        return this.shipments.find(s => s.id === id);
    }

    addShipment(shipment) {
        shipment.id = this.generateId();
        shipment.createdAt = new Date().toISOString();
        this.shipments.push(shipment);
        this.save('shipments', this.shipments);
        return shipment;
    }

    updateShipment(id, updatedData) {
        const index = this.shipments.findIndex(s => s.id === id);
        if (index !== -1) {
            this.shipments[index] = { ...this.shipments[index], ...updatedData };
            this.save('shipments', this.shipments);
            return this.shipments[index];
        }
        return null;
    }

    deleteShipment(id) {
        this.shipments = this.shipments.filter(s => s.id !== id);
        this.save('shipments', this.shipments);
    }

    // 收付款操作
    getPayments() {
        return this.payments;
    }

    getPaymentById(id) {
        return this.payments.find(p => p.id === id);
    }

    addPayment(payment) {
        payment.id = this.generateId();
        payment.createdAt = new Date().toISOString();
        this.payments.push(payment);
        this.save('payments', this.payments);
        return payment;
    }

    updatePayment(id, updatedData) {
        const index = this.payments.findIndex(p => p.id === id);
        if (index !== -1) {
            this.payments[index] = { ...this.payments[index], ...updatedData };
            this.save('payments', this.payments);
            return this.payments[index];
        }
        return null;
    }

    deletePayment(id) {
        this.payments = this.payments.filter(p => p.id !== id);
        this.save('payments', this.payments);
    }
}

// 应用主类
class CRMApp {
    constructor() {
        this.dataStore = new DataStore();
        this.currentPage = 'dashboard';
        this.paymentSearchQuery = '';
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupModals();
        this.setupForms();
        this.setupSearch();
        this.setupFilters();
        this.setupExcelImportExport();
        this.setupPaymentExport();
        this.setupCustomerAutocomplete();
        this.renderDashboard();
    }

    // 导航设置
    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.dataset.page;
                this.navigateToPage(page);
            });
        });
    }

    navigateToPage(page) {
        this.currentPage = page;

        // 更新导航激活状态
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.page === page);
        });

        // 更新页面显示
        document.querySelectorAll('.page').forEach(pageEl => {
            pageEl.classList.remove('active');
        });
        document.getElementById(`${page}-page`).classList.add('active');

        // 更新页面标题
        const titles = {
            dashboard: '仪表板',
            customers: '客户管理',
            contacts: '联系记录',
            opportunities: '销售机会',
            samples: '寄样管理',
            shipments: '发货管理',
            payments: '收付款'
        };
        document.getElementById('page-title').textContent = titles[page];

        // 渲染对应页面内容
        switch(page) {
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'customers':
                this.renderCustomers();
                break;
            case 'contacts':
                this.renderContacts();
                break;
            case 'opportunities':
                this.renderOpportunities();
                break;
            case 'samples':
                this.renderSamples();
                break;
            case 'shipments':
                this.renderShipments();
                break;
            case 'payments':
                this.renderPayments();
                break;
        }
    }

    // 模态框设置
    setupModals() {
        const modals = ['customer-modal', 'contact-modal', 'opportunity-modal', 'sample-modal', 'shipment-modal', 'image-viewer-modal', 'payment-modal'];

        modals.forEach(modalId => {
            const modal = document.getElementById(modalId);
            const closes = modal.querySelectorAll('.close, .modal-close');

            closes.forEach(close => {
                close.addEventListener('click', () => {
                    modal.classList.remove('active');
                });
            });

            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        });

        // 添加按钮事件
        document.getElementById('add-customer-btn').addEventListener('click', () => {
            this.openCustomerModal();
        });

        document.getElementById('add-contact-btn').addEventListener('click', () => {
            this.openContactModal();
        });

        document.getElementById('add-opportunity-btn').addEventListener('click', () => {
            this.openOpportunityModal();
        });

        document.getElementById('add-sample-btn').addEventListener('click', () => {
            this.openSampleModal();
        });

        document.getElementById('add-shipment-btn').addEventListener('click', () => {
            this.openShipmentModal();
        });

        document.getElementById('add-income-btn').addEventListener('click', () => {
            this.openPaymentModal('收款');
        });

        document.getElementById('add-expense-btn').addEventListener('click', () => {
            this.openPaymentModal('付款');
        });
    }

    // 表单设置
    setupForms() {
        // 客户表单
        document.getElementById('customer-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveCustomer();
        });

        // 联系记录表单
        document.getElementById('contact-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveContact();
        });

        // 销售机会表单
        document.getElementById('opportunity-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveOpportunity();
        });

        // 寄样表单
        document.getElementById('sample-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveSample();
        });

        // 发货表单
        document.getElementById('shipment-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveShipment();
        });

        // 收付款表单
        document.getElementById('payment-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.savePayment();
        });
    }

    // 搜索设置
    setupSearch() {
        const searchInput = document.getElementById('global-search');
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            this.performSearch(query);
        });
    }

    performSearch(query) {
        if (this.currentPage === 'customers') {
            this.renderCustomers(query);
        } else if (this.currentPage === 'contacts') {
            this.renderContacts(query);
        } else if (this.currentPage === 'opportunities') {
            this.renderOpportunities(query);
        } else if (this.currentPage === 'samples') {
            this.renderSamples(query);
        } else if (this.currentPage === 'shipments') {
            this.renderShipments(query);
        } else if (this.currentPage === 'payments') {
            this.renderPayments(query);
        }
    }

    // 筛选设置
    setupFilters() {
        // 客户状态筛选
        document.getElementById('customer-status-filter').addEventListener('change', () => {
            this.renderCustomers();
        });

        // 客户排序
        document.getElementById('customer-sort').addEventListener('change', () => {
            this.renderCustomers();
        });

        // 销售机会阶段筛选
        document.getElementById('opportunity-stage-filter').addEventListener('change', () => {
            this.renderOpportunities();
        });

        // 寄样状态筛选
        document.getElementById('sample-status-filter').addEventListener('change', () => {
            this.renderSamples();
        });

        // 发货状态筛选
        document.getElementById('shipment-status-filter').addEventListener('change', () => {
            this.renderShipments();
        });

        // 收付款筛选
        document.getElementById('payment-type-filter').addEventListener('change', () => {
            this.renderPayments();
        });

        document.getElementById('payment-date-from').addEventListener('change', () => {
            this.renderPayments();
        });

        document.getElementById('payment-date-to').addEventListener('change', () => {
            this.renderPayments();
        });

        document.getElementById('reset-payment-filter').addEventListener('click', () => {
            document.getElementById('payment-type-filter').value = '';
            document.getElementById('payment-date-from').value = '';
            document.getElementById('payment-date-to').value = '';
            this.renderPayments();
        });
    }

    // 客户自动完成设置
    setupCustomerAutocomplete() {
        const autocompleteConfigs = [
            { input: 'contact-customer-input', suggestions: 'contact-customer-suggestions', hiddenId: 'contact-customer-id' },
            { input: 'opportunity-customer-input', suggestions: 'opportunity-customer-suggestions', hiddenId: 'opportunity-customer-id' },
            { input: 'sample-customer-input', suggestions: 'sample-customer-suggestions', hiddenId: 'sample-customer-id' },
            { input: 'shipment-customer-input', suggestions: 'shipment-customer-suggestions', hiddenId: 'shipment-customer-id' },
            { input: 'payment-customer-input', suggestions: 'payment-customer-suggestions', hiddenId: 'payment-customer-id' }
        ];

        autocompleteConfigs.forEach(config => {
            this.initAutocomplete(config.input, config.suggestions, config.hiddenId);
        });
    }

    initAutocomplete(inputId, suggestionsId, hiddenIdField) {
        const input = document.getElementById(inputId);
        const suggestionsDiv = document.getElementById(suggestionsId);
        const hiddenId = document.getElementById(hiddenIdField);
        let selectedIndex = -1;

        // 输入事件
        input.addEventListener('input', () => {
            if (hiddenId) {
                hiddenId.value = '';
            }
            const query = input.value.trim().toLowerCase();

            if (query.length === 0) {
                suggestionsDiv.classList.remove('active');
                if (hiddenId) {
                    hiddenId.value = '';
                }
                return;
            }

            const customers = this.dataStore.getCustomers();
            const filtered = customers.filter(c =>
                c.name.toLowerCase().includes(query) ||
                (c.company && c.company.toLowerCase().includes(query))
            );

            this.renderSuggestions(filtered, suggestionsDiv, input, hiddenId);
            selectedIndex = -1;
        });

        // 键盘导航
        input.addEventListener('keydown', (e) => {
            const items = suggestionsDiv.querySelectorAll('.autocomplete-item');

            if (e.key === 'ArrowDown') {
                e.preventDefault();
                selectedIndex = (selectedIndex + 1) % items.length;
                this.updateSelection(items, selectedIndex);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                selectedIndex = selectedIndex <= 0 ? items.length - 1 : selectedIndex - 1;
                this.updateSelection(items, selectedIndex);
            } else if (e.key === 'Enter' && selectedIndex >= 0) {
                e.preventDefault();
                items[selectedIndex].click();
            } else if (e.key === 'Escape') {
                suggestionsDiv.classList.remove('active');
            }
        });

        // 点击外部关闭
        document.addEventListener('click', (e) => {
            if (!input.contains(e.target) && !suggestionsDiv.contains(e.target)) {
                suggestionsDiv.classList.remove('active');
            }
        });

        // 获得焦点时如果有值则显示建议
        input.addEventListener('focus', () => {
            if (input.value.trim().length > 0) {
                const event = new Event('input');
                input.dispatchEvent(event);
            }
        });
    }

    renderSuggestions(customers, suggestionsDiv, input, hiddenId) {
        if (customers.length === 0) {
            suggestionsDiv.innerHTML = '<div class="autocomplete-no-results">未找到匹配的客户</div>';
            suggestionsDiv.classList.add('active');
            return;
        }

        const html = customers.map(c => `
            <div class="autocomplete-item" data-id="${c.id}" data-name="${c.name}">
                <div class="autocomplete-item-name">${c.name}</div>
                <div class="autocomplete-item-company">${c.company || '无公司信息'} ${c.phone ? '· ' + c.phone : ''}</div>
            </div>
        `).join('');

        suggestionsDiv.innerHTML = html;
        suggestionsDiv.classList.add('active');

        // 添加点击事件
        suggestionsDiv.querySelectorAll('.autocomplete-item').forEach(item => {
            item.addEventListener('click', () => {
                input.value = item.dataset.name;
                hiddenId.value = item.dataset.id;
                suggestionsDiv.classList.remove('active');
            });
        });
    }

    updateSelection(items, selectedIndex) {
        items.forEach((item, index) => {
            if (index === selectedIndex) {
                item.classList.add('selected');
                item.scrollIntoView({ block: 'nearest' });
            } else {
                item.classList.remove('selected');
            }
        });
    }

    // Excel导入导出设置
    setupExcelImportExport() {
        // 下载模板按钮
        document.getElementById('download-template-btn').addEventListener('click', () => {
            this.downloadExcelTemplate();
        });

        // 导入Excel按钮
        document.getElementById('import-excel-btn').addEventListener('click', () => {
            document.getElementById('excel-file-input').click();
        });

        // 文件选择处理
        document.getElementById('excel-file-input').addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                this.importExcelFile(file);
            }
            // 清空文件输入，允许重复选择同一文件
            e.target.value = '';
        });
    }

    setupPaymentExport() {
        const exportBtn = document.getElementById('export-payments-btn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.exportPaymentsToExcel());
        }
    }

    // 下载Excel模板
    downloadExcelTemplate() {
        try {
            // 创建模板数据
            const templateData = [
                {
                    '客户姓名': '张三',
                    '公司名称': '科技有限公司',
                    '物流公司': '顺丰速运',
                    '联系电话': '13800138000',
                    '客户状态': '活跃客户',
                    '地址': '北京市朝阳区',
                    '备注': '示例客户'
                },
                {
                    '客户姓名': '李四',
                    '公司名称': '商贸公司',
                    '物流公司': '圆通速递',
                    '联系电话': '13900139000',
                    '客户状态': '潜在客户',
                    '地址': '上海市浦东新区',
                    '备注': ''
                }
            ];

            // 创建工作簿
            const wb = XLSX.utils.book_new();
            const ws = XLSX.utils.json_to_sheet(templateData);

            // 设置列宽
            ws['!cols'] = [
                { wch: 15 },  // 客户姓名
                { wch: 20 },  // 公司名称
                { wch: 25 },  // 电子邮箱
                { wch: 15 },  // 联系电话
                { wch: 12 },  // 客户状态
                { wch: 25 },  // 地址
                { wch: 30 }   // 备注
            ];

            // 添加工作表到工作簿
            XLSX.utils.book_append_sheet(wb, ws, '客户数据');

            // 创建说明页
            const instructionData = [
                { '字段名': '客户姓名', '是否必填': '是', '说明': '客户的真实姓名' },
                { '字段名': '公司名称', '是否必填': '否', '说明': '客户所在公司' },
                { '字段名': '物流公司', '是否必填': '否', '说明': '客户常用的物流公司' },
                { '字段名': '联系电话', '是否必填': '否', '说明': '客户的联系电话' },
                { '字段名': '客户状态', '是否必填': '否', '说明': '必须是：潜在客户、活跃客户、休眠客户 之一，默认为潜在客户' },
                { '字段名': '地址', '是否必填': '否', '说明': '客户地址' },
                { '字段名': '备注', '是否必填': '否', '说明': '其他备注信息' }
            ];
            const wsInstructions = XLSX.utils.json_to_sheet(instructionData);
            wsInstructions['!cols'] = [
                { wch: 15 },
                { wch: 12 },
                { wch: 50 }
            ];
            XLSX.utils.book_append_sheet(wb, wsInstructions, '填写说明');

            // 下载文件
            XLSX.writeFile(wb, '客户导入模板.xlsx');

            this.showNotification('模板下载成功！请按照模板格式填写客户数据。', 'success');
        } catch (error) {
            console.error('下载模板失败:', error);
            this.showNotification('下载模板失败，请重试。', 'error');
        }
    }

    // 导入Excel文件
    importExcelFile(file) {
        const reader = new FileReader();

        reader.onload = (e) => {
            try {
                // 读取Excel文件
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });

                // 获取第一个工作表
                const firstSheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[firstSheetName];

                // 转换为JSON
                const jsonData = XLSX.utils.sheet_to_json(worksheet);

                if (jsonData.length === 0) {
                    this.showNotification('Excel文件中没有数据！', 'error');
                    return;
                }

                // 处理导入数据
                this.processImportedData(jsonData);

            } catch (error) {
                console.error('导入失败:', error);
                this.showNotification('导入失败：文件格式错误或数据无效。', 'error');
            }
        };

        reader.onerror = () => {
            this.showNotification('读取文件失败，请重试。', 'error');
        };

        reader.readAsArrayBuffer(file);
    }

    // 处理导入的数据
    processImportedData(jsonData) {
        let successCount = 0;
        let errorCount = 0;
        const errors = [];

        jsonData.forEach((row, index) => {
            try {
                // 映射字段名（支持中英文字段名）
                const customerData = {
                    name: row['客户姓名'] || row['name'] || row['姓名'],
                    company: row['公司名称'] || row['company'] || row['公司'] || '',
                    logistics: row['物流公司'] || row['logistics'] || row['物流'] || '',
                    phone: row['联系电话'] || row['phone'] || row['电话'] || '',
                    status: row['客户状态'] || row['status'] || row['状态'] || '潜在客户',
                    address: row['地址'] || row['address'] || '',
                    notes: row['备注'] || row['notes'] || row['备注信息'] || ''
                };

                // 验证必填字段
                if (!customerData.name || customerData.name.trim() === '') {
                    errors.push(`第${index + 2}行：客户姓名不能为空`);
                    errorCount++;
                    return;
                }

                // 验证客户状态
                const validStatuses = ['潜在客户', '活跃客户', '休眠客户'];
                if (!validStatuses.includes(customerData.status)) {
                    customerData.status = '潜在客户';
                }

                // 添加客户
                this.dataStore.addCustomer(customerData);
                successCount++;

            } catch (error) {
                errors.push(`第${index + 2}行：${error.message}`);
                errorCount++;
            }
        });

        // 显示导入结果
        let message = `导入完成！成功：${successCount}条`;
        if (errorCount > 0) {
            message += `，失败：${errorCount}条`;
            if (errors.length > 0) {
                message += `\n\n错误详情：\n${errors.slice(0, 5).join('\n')}`;
                if (errors.length > 5) {
                    message += `\n...还有${errors.length - 5}条错误`;
                }
            }
        }

        this.showNotification(message, errorCount > 0 ? 'warning' : 'success');

        // 刷新页面显示
        this.renderCustomers();
        this.renderDashboard();
    }

    // 显示通知
    showNotification(message, type = 'info') {
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : type === 'warning' ? '#f59e0b' : '#3b82f6'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            max-width: 400px;
            word-wrap: break-word;
            white-space: pre-line;
            animation: slideInRight 0.3s ease;
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        // 3秒后自动移除
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 5000);
    }

    // 渲染仪表板
    renderDashboard() {
        const customers = this.dataStore.getCustomers();
        const contacts = this.dataStore.getContacts();
        const opportunities = this.dataStore.getOpportunities();
        const samples = this.dataStore.getSamples();
        const shipments = this.dataStore.getShipments();

        // 更新统计数据
        document.getElementById('total-customers').textContent = customers.length;
        document.getElementById('total-opportunities').textContent = opportunities.length;
        document.getElementById('total-contacts').textContent = contacts.length;

        // 计算预期收益
        const totalRevenue = opportunities
            .filter(o => o.stage !== '已失败')
            .reduce((sum, o) => sum + (parseFloat(o.value) || 0), 0);
        document.getElementById('total-revenue').textContent = `¥${totalRevenue.toLocaleString()}`;

        // 计算未发样品数（待发货状态）
        const pendingSamples = samples.filter(s => s.status === '待发货').length;
        document.getElementById('pending-samples').textContent = pendingSamples;

        // 计算未收款和已收款金额
        let unpaidAmount = 0;
        let paidAmount = 0;

        shipments.forEach(s => {
            const amount = parseFloat(s.amount) || 0;
            if (s.paymentStatus === '已收款') {
                paidAmount += amount;
            } else {
                unpaidAmount += amount;
            }
        });

        document.getElementById('unpaid-amount').textContent = `¥${unpaidAmount.toLocaleString()}`;
        document.getElementById('paid-amount').textContent = `¥${paidAmount.toLocaleString()}`;

        // 计算账户余额（收款 - 付款）
        const paymentSummary = this.getPaymentsData({ applyFilters: false }).totals;
        document.getElementById('account-balance').textContent = `¥${paymentSummary.balance.toLocaleString()}`;

        // 渲染最近客户
        const recentCustomers = [...customers]
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 5);

        const recentCustomersHtml = recentCustomers.length > 0
            ? recentCustomers.map(c => `
                <div class="recent-item">
                    <div class="recent-item-title">${c.name} - ${c.company || '未填写公司'}</div>
                    <div class="recent-item-meta">
                        <span class="badge badge-${this.getStatusBadgeClass(c.status)}">${c.status}</span>
                        <span> · ${this.formatDate(c.createdAt)}</span>
                    </div>
                </div>
            `).join('')
            : '<div class="empty-state"><p>暂无客户数据</p></div>';

        document.getElementById('recent-customers').innerHTML = recentCustomersHtml;

        // 渲染最新联系记录
        const recentContacts = [...contacts]
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5);

        const recentContactsHtml = recentContacts.length > 0
            ? recentContacts.map(c => {
                const customer = this.dataStore.getCustomerById(c.customerId);
                return `
                    <div class="recent-item">
                        <div class="recent-item-title">${customer?.name || '未知客户'} - ${c.type}</div>
                        <div class="recent-item-meta">${c.subject || c.notes.substring(0, 50)}...</div>
                        <div class="recent-item-meta">${this.formatDate(c.date)}</div>
                    </div>
                `;
            }).join('')
            : '<div class="empty-state"><p>暂无联系记录</p></div>';

        document.getElementById('recent-contacts').innerHTML = recentContactsHtml;
    }

    // 渲染客户列表
    renderCustomers(searchQuery = '') {
        let customers = this.dataStore.getCustomers();

        // 搜索过滤
        if (searchQuery) {
            customers = customers.filter(c =>
                c.name.toLowerCase().includes(searchQuery) ||
                (c.company && c.company.toLowerCase().includes(searchQuery)) ||
                (c.logistics && c.logistics.toLowerCase().includes(searchQuery))
            );
        }

        // 状态过滤
        const statusFilter = document.getElementById('customer-status-filter').value;
        if (statusFilter) {
            customers = customers.filter(c => c.status === statusFilter);
        }

        // 排序
        const sortBy = document.getElementById('customer-sort').value;
        customers = this.sortCustomers(customers, sortBy);

        const listEl = document.getElementById('customers-list');

        if (customers.length === 0) {
            listEl.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">👥</div>
                    <h3>暂无客户</h3>
                    <p>点击"添加客户"按钮创建第一个客户</p>
                </div>
            `;
            return;
        }

        const html = `
            <div class="table-row header">
                <div class="table-cell">客户姓名</div>
                <div class="table-cell">公司</div>
                <div class="table-cell">联系方式</div>
                <div class="table-cell">状态</div>
                <div class="table-cell">创建时间</div>
                <div class="table-cell">操作</div>
            </div>
            ${customers.map(c => `
                <div class="table-row">
                    <div class="table-cell"><strong>${c.name}</strong></div>
                    <div class="table-cell">${c.company || '-'}</div>
                    <div class="table-cell">
                        ${c.phone ? `📞 ${c.phone}` : ''}<br>
                        ${c.email ? `📧 ${c.email}` : ''}
                    </div>
                    <div class="table-cell">
                        <span class="badge badge-${this.getStatusBadgeClass(c.status)}">${c.status}</span>
                    </div>
                    <div class="table-cell">${this.formatDate(c.createdAt)}</div>
                    <div class="table-cell table-actions">
                        <button class="btn-secondary btn-small btn-icon" onclick="app.copyCustomerInfo('${c.id}')" title="复制客户信息">📋</button>
                        <button class="btn-primary btn-small" onclick="app.editCustomer('${c.id}')">编辑</button>
                        <button class="btn-danger btn-small" onclick="app.deleteCustomerConfirm('${c.id}')">删除</button>
                    </div>
                </div>
            `).join('')}
        `;

        listEl.innerHTML = html;
    }

    sortCustomers(customers, sortBy) {
        switch(sortBy) {
            case 'date-desc':
                return customers.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            case 'date-asc':
                return customers.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
            case 'name-asc':
                return customers.sort((a, b) => a.name.localeCompare(b.name));
            case 'name-desc':
                return customers.sort((a, b) => b.name.localeCompare(a.name));
            default:
                return customers;
        }
    }

    // 渲染联系记录
    renderContacts(searchQuery = '') {
        let contacts = this.dataStore.getContacts();

        if (searchQuery) {
            contacts = contacts.filter(c => {
                const customer = this.dataStore.getCustomerById(c.customerId);
                return (customer && customer.name.toLowerCase().includes(searchQuery)) ||
                       c.subject.toLowerCase().includes(searchQuery) ||
                       c.notes.toLowerCase().includes(searchQuery);
            });
        }

        contacts = contacts.sort((a, b) => new Date(b.date) - new Date(a.date));

        const listEl = document.getElementById('contacts-list');

        if (contacts.length === 0) {
            listEl.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📝</div>
                    <h3>暂无联系记录</h3>
                    <p>点击"添加联系记录"按钮创建第一条记录</p>
                </div>
            `;
            return;
        }

        const html = `
            <div class="contacts-table-row header">
                <div class="table-cell">客户</div>
                <div class="table-cell">联系方式</div>
                <div class="table-cell">日期</div>
                <div class="table-cell">内容</div>
                <div class="table-cell">操作</div>
            </div>
            ${contacts.map(c => {
                const customer = this.dataStore.getCustomerById(c.customerId);
                return `
                    <div class="contacts-table-row">
                        <div class="table-cell"><strong>${customer?.name || '未知客户'}</strong></div>
                        <div class="table-cell"><span class="badge badge-primary">${c.type}</span></div>
                        <div class="table-cell">${this.formatDate(c.date)}</div>
                        <div class="table-cell">
                            ${c.subject ? `<strong>${c.subject}</strong><br>` : ''}
                            ${c.notes.substring(0, 100)}${c.notes.length > 100 ? '...' : ''}
                        </div>
                        <div class="table-cell table-actions">
                            <button class="btn-danger btn-small" onclick="app.deleteContactConfirm('${c.id}')">删除</button>
                        </div>
                    </div>
                `;
            }).join('')}
        `;

        listEl.innerHTML = html;
    }

    // 渲染销售机会
    renderOpportunities(searchQuery = '') {
        let opportunities = this.dataStore.getOpportunities();

        if (searchQuery) {
            opportunities = opportunities.filter(o => {
                const customer = this.dataStore.getCustomerById(o.customerId);
                return (customer && customer.name.toLowerCase().includes(searchQuery)) ||
                       o.title.toLowerCase().includes(searchQuery);
            });
        }

        const stageFilter = document.getElementById('opportunity-stage-filter').value;
        if (stageFilter) {
            opportunities = opportunities.filter(o => o.stage === stageFilter);
        }

        opportunities = opportunities.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        const listEl = document.getElementById('opportunities-list');

        if (opportunities.length === 0) {
            listEl.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">💼</div>
                    <h3>暂无销售机会</h3>
                    <p>点击"添加销售机会"按钮创建第一个机会</p>
                </div>
            `;
            return;
        }

        const html = `
            <div class="opportunities-table-row header">
                <div class="table-cell">客户</div>
                <div class="table-cell">机会名称</div>
                <div class="table-cell">金额</div>
                <div class="table-cell">阶段</div>
                <div class="table-cell">预计成交</div>
                <div class="table-cell">操作</div>
            </div>
            ${opportunities.map(o => {
                const customer = this.dataStore.getCustomerById(o.customerId);
                return `
                    <div class="opportunities-table-row">
                        <div class="table-cell"><strong>${customer?.name || '未知客户'}</strong></div>
                        <div class="table-cell">${o.title}</div>
                        <div class="table-cell">¥${parseFloat(o.value || 0).toLocaleString()}</div>
                        <div class="table-cell">
                            <span class="badge badge-${this.getStageBadgeClass(o.stage)}">${o.stage}</span>
                            <small>(${o.probability}%)</small>
                        </div>
                        <div class="table-cell">${o.closeDate ? this.formatDate(o.closeDate) : '-'}</div>
                        <div class="table-cell table-actions">
                            <button class="btn-primary btn-small" onclick="app.editOpportunity('${o.id}')">编辑</button>
                            <button class="btn-danger btn-small" onclick="app.deleteOpportunityConfirm('${o.id}')">删除</button>
                        </div>
                    </div>
                `;
            }).join('')}
        `;

        listEl.innerHTML = html;
    }

    // 客户模态框操作
    openCustomerModal(customerId = null) {
        const modal = document.getElementById('customer-modal');
        const form = document.getElementById('customer-form');
        form.reset();

        if (customerId) {
            const customer = this.dataStore.getCustomerById(customerId);
            if (customer) {
                document.getElementById('customer-modal-title').textContent = '编辑客户';
                document.getElementById('customer-id').value = customer.id;
                document.getElementById('customer-name').value = customer.name;
                document.getElementById('customer-company').value = customer.company || '';
                document.getElementById('customer-logistics').value = customer.logistics || '';
                document.getElementById('customer-phone').value = customer.phone || '';
                document.getElementById('customer-status').value = customer.status;
                document.getElementById('customer-address').value = customer.address || '';
                document.getElementById('customer-notes').value = customer.notes || '';
            }
        } else {
            document.getElementById('customer-modal-title').textContent = '添加客户';
        }

        modal.classList.add('active');
    }

    saveCustomer() {
        const id = document.getElementById('customer-id').value;
        const customerData = {
            name: document.getElementById('customer-name').value,
            company: document.getElementById('customer-company').value,
            logistics: document.getElementById('customer-logistics').value,
            phone: document.getElementById('customer-phone').value,
            status: document.getElementById('customer-status').value,
            address: document.getElementById('customer-address').value,
            notes: document.getElementById('customer-notes').value
        };

        if (id) {
            this.dataStore.updateCustomer(id, customerData);
        } else {
            this.dataStore.addCustomer(customerData);
        }

        document.getElementById('customer-modal').classList.remove('active');
        this.renderCustomers();
        this.renderDashboard();
    }

    editCustomer(id) {
        this.openCustomerModal(id);
    }

    deleteCustomerConfirm(id) {
        if (confirm('确定要删除这个客户吗？这将同时删除相关的联系记录和销售机会。')) {
            this.dataStore.deleteCustomer(id);
            this.renderCustomers();
            this.renderDashboard();
        }
    }

    // 联系记录模态框操作
    openContactModal() {
        const modal = document.getElementById('contact-modal');
        const form = document.getElementById('contact-form');
        form.reset();

        // 设置今天的日期
        document.getElementById('contact-date').valueAsDate = new Date();

        // 清空客户输入
        document.getElementById('contact-customer-input').value = '';
        document.getElementById('contact-customer-id').value = '';

        modal.classList.add('active');
    }

    saveContact() {
        const contactData = {
            customerId: document.getElementById('contact-customer-id').value,
            type: document.getElementById('contact-type').value,
            date: document.getElementById('contact-date').value,
            subject: document.getElementById('contact-subject').value,
            notes: document.getElementById('contact-notes').value
        };

        if (!contactData.customerId) {
            this.showNotification('请选择客户', 'error');
            return;
        }

        this.dataStore.addContact(contactData);
        document.getElementById('contact-modal').classList.remove('active');
        this.renderContacts();
        this.renderDashboard();
        this.showNotification('联系记录已添加', 'success');
    }

    deleteContactConfirm(id) {
        if (confirm('确定要删除这条联系记录吗?')) {
            this.dataStore.deleteContact(id);
            this.renderContacts();
            this.renderDashboard();
        }
    }

    // 销售机会模态框操作
    openOpportunityModal(opportunityId = null) {
        const modal = document.getElementById('opportunity-modal');
        const form = document.getElementById('opportunity-form');
        form.reset();

        if (opportunityId) {
            const opportunity = this.dataStore.getOpportunities().find(o => o.id === opportunityId);
            if (opportunity) {
                const customer = this.dataStore.getCustomerById(opportunity.customerId);
                document.getElementById('opportunity-id').value = opportunity.id;
                document.getElementById('opportunity-customer-input').value = customer ? customer.name : '';
                document.getElementById('opportunity-customer-id').value = opportunity.customerId;
                document.getElementById('opportunity-title').value = opportunity.title;
                document.getElementById('opportunity-value').value = opportunity.value;
                document.getElementById('opportunity-stage').value = opportunity.stage;
                document.getElementById('opportunity-probability').value = opportunity.probability;
                document.getElementById('opportunity-close-date').value = opportunity.closeDate || '';
                document.getElementById('opportunity-notes').value = opportunity.notes || '';
            }
        } else {
            document.getElementById('opportunity-customer-input').value = '';
            document.getElementById('opportunity-customer-id').value = '';
        }

        modal.classList.add('active');
    }

    saveOpportunity() {
        const id = document.getElementById('opportunity-id').value;
        const opportunityData = {
            customerId: document.getElementById('opportunity-customer-id').value,
            title: document.getElementById('opportunity-title').value,
            value: document.getElementById('opportunity-value').value,
            stage: document.getElementById('opportunity-stage').value,
            probability: document.getElementById('opportunity-probability').value,
            closeDate: document.getElementById('opportunity-close-date').value,
            notes: document.getElementById('opportunity-notes').value
        };

        if (!opportunityData.customerId) {
            this.showNotification('请选择客户', 'error');
            return;
        }

        if (id) {
            this.dataStore.updateOpportunity(id, opportunityData);
            this.showNotification('销售机会已更新', 'success');
        } else {
            this.dataStore.addOpportunity(opportunityData);
            this.showNotification('销售机会已添加', 'success');
        }

        document.getElementById('opportunity-modal').classList.remove('active');
        this.renderOpportunities();
        this.renderDashboard();
    }

    editOpportunity(id) {
        this.openOpportunityModal(id);
    }

    deleteOpportunityConfirm(id) {
        if (confirm('确定要删除这个销售机会吗?')) {
            this.dataStore.deleteOpportunity(id);
            this.renderOpportunities();
            this.renderDashboard();
        }
    }

    // 工具方法
    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diff = now - date;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (days === 0) return '今天';
        if (days === 1) return '昨天';
        if (days < 7) return `${days}天前`;

        return date.toLocaleDateString('zh-CN');
    }

    getStatusBadgeClass(status) {
        const map = {
            '潜在客户': 'warning',
            '活跃客户': 'success',
            '休眠客户': 'danger'
        };
        return map[status] || 'primary';
    }

    getStageBadgeClass(stage) {
        const map = {
            '初步接触': 'primary',
            '需求分析': 'primary',
            '方案报价': 'warning',
            '谈判签约': 'warning',
            '已成交': 'success',
            '已失败': 'danger'
        };
        return map[stage] || 'primary';
    }

    // 寄样管理功能
    renderSamples(searchQuery = '') {
        let samples = this.dataStore.getSamples();

        // 搜索过滤
        if (searchQuery) {
            samples = samples.filter(s => {
                const customer = this.dataStore.getCustomerById(s.customerId);
                return (customer && customer.name.toLowerCase().includes(searchQuery)) ||
                       s.productName.toLowerCase().includes(searchQuery) ||
                       s.trackingNumber.toLowerCase().includes(searchQuery);
            });
        }

        // 状态过滤
        const statusFilter = document.getElementById('sample-status-filter').value;
        if (statusFilter) {
            samples = samples.filter(s => s.status === statusFilter);
        }

        // 按日期排序
        samples = samples.sort((a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt));

        const listEl = document.getElementById('samples-list');

        if (samples.length === 0) {
            listEl.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📦</div>
                    <h3>暂无寄样记录</h3>
                    <p>点击"新增寄样"按钮创建第一条寄样记录</p>
                </div>
            `;
            return;
        }

        const html = `
            <div class="table-row header">
                <div class="table-cell">客户</div>
                <div class="table-cell">客户地址</div>
                <div class="table-cell">样品名称</div>
                <div class="table-cell">数量</div>
                <div class="table-cell">快递公司</div>
                <div class="table-cell">发样快递公司</div>
                <div class="table-cell">快递单号</div>
                <div class="table-cell">状态</div>
                <div class="table-cell">寄样日期</div>
                <div class="table-cell">操作</div>
            </div>
            ${samples.map(s => {
                const customer = this.dataStore.getCustomerById(s.customerId);
                return `
                    <div class="table-row">
                        <div class="table-cell"><strong>${customer?.name || '未知客户'}</strong></div>
                        <div class="table-cell">${customer?.address || '-'}</div>
                        <div class="table-cell">${s.productName}</div>
                        <div class="table-cell">${s.quantity || '-'}</div>
                        <div class="table-cell">${s.courier}</div>
                        <div class="table-cell">${s.deliveryCourier || '-'}</div>
                        <div class="table-cell">${s.trackingNumber}</div>
                        <div class="table-cell">
                            <span class="badge badge-${this.getSampleStatusBadgeClass(s.status)}">${s.status}</span>
                        </div>
                        <div class="table-cell">${s.date ? this.formatDate(s.date) : '-'}</div>
                        <div class="table-cell table-actions">
                            <button class="btn-primary btn-small" onclick="app.editSample('${s.id}')">编辑</button>
                            <button class="btn-danger btn-small" onclick="app.deleteSampleConfirm('${s.id}')">删除</button>
                        </div>
                    </div>
                `;
            }).join('')}
        `;

        listEl.innerHTML = html;
    }

    openSampleModal(sampleId = null) {
        const modal = document.getElementById('sample-modal');
        const form = document.getElementById('sample-form');
        form.reset();

        if (sampleId) {
            const sample = this.dataStore.getSampleById(sampleId);
            if (sample) {
                const customer = this.dataStore.getCustomerById(sample.customerId);
                document.getElementById('sample-modal-title').textContent = '编辑寄样';
                document.getElementById('sample-id').value = sample.id;
                document.getElementById('sample-customer-input').value = customer ? customer.name : '';
                document.getElementById('sample-customer-id').value = sample.customerId;
                document.getElementById('sample-product-name').value = sample.productName;
                document.getElementById('sample-quantity').value = sample.quantity || '';
                document.getElementById('sample-courier').value = sample.courier;
                document.getElementById('sample-delivery-courier').value = sample.deliveryCourier || '';
                document.getElementById('sample-tracking-number').value = sample.trackingNumber;
                document.getElementById('sample-status').value = sample.status;
                document.getElementById('sample-date').value = sample.date || '';
                document.getElementById('sample-notes').value = sample.notes || '';
            }
        } else {
            document.getElementById('sample-modal-title').textContent = '新增寄样';
            document.getElementById('sample-customer-input').value = '';
            document.getElementById('sample-customer-id').value = '';
            // 设置默认日期为今天
            document.getElementById('sample-date').valueAsDate = new Date();
        }

        modal.classList.add('active');
    }

    saveSample() {
        const id = document.getElementById('sample-id').value;
        const sampleData = {
            customerId: document.getElementById('sample-customer-id').value,
            productName: document.getElementById('sample-product-name').value,
            quantity: document.getElementById('sample-quantity').value,
            courier: document.getElementById('sample-courier').value,
            deliveryCourier: document.getElementById('sample-delivery-courier').value,
            trackingNumber: document.getElementById('sample-tracking-number').value,
            status: document.getElementById('sample-status').value,
            date: document.getElementById('sample-date').value,
            notes: document.getElementById('sample-notes').value
        };

        if (!sampleData.customerId) {
            this.showNotification('请选择客户', 'error');
            return;
        }

        if (id) {
            this.dataStore.updateSample(id, sampleData);
            this.showNotification('寄样记录已更新', 'success');
        } else {
            this.dataStore.addSample(sampleData);
            this.showNotification('寄样记录已添加', 'success');
        }

        document.getElementById('sample-modal').classList.remove('active');
        this.renderSamples();
        this.renderDashboard();
    }

    editSample(id) {
        this.openSampleModal(id);
    }

    deleteSampleConfirm(id) {
        if (confirm('确定要删除这条寄样记录吗？')) {
            this.dataStore.deleteSample(id);
            this.showNotification('寄样记录已删除', 'success');
            this.renderSamples();
        }
    }

    getSampleStatusBadgeClass(status) {
        const map = {
            '待发货': 'warning',
            '已发货': 'primary',
            '已签收': 'success',
            '已取消': 'danger'
        };
        return map[status] || 'primary';
    }

    // 发货管理功能
    renderShipments(searchQuery = '') {
        let shipments = this.dataStore.getShipments();

        // 搜索过滤
        if (searchQuery) {
            shipments = shipments.filter(s => {
                const customer = this.dataStore.getCustomerById(s.customerId);
                return (customer && customer.name.toLowerCase().includes(searchQuery)) ||
                       s.productName.toLowerCase().includes(searchQuery) ||
                       s.trackingNumber.toLowerCase().includes(searchQuery);
            });
        }

        // 状态过滤
        const statusFilter = document.getElementById('shipment-status-filter').value;
        if (statusFilter) {
            shipments = shipments.filter(s => s.status === statusFilter);
        }

        // 按日期排序
        shipments = shipments.sort((a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt));

        const listEl = document.getElementById('shipments-list');

        if (shipments.length === 0) {
            listEl.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">🚚</div>
                    <h3>暂无发货记录</h3>
                    <p>点击"新增发货"按钮创建第一条发货记录</p>
                </div>
            `;
            return;
        }

        const html = `
            <div class="table-row header">
                <div class="table-cell">客户</div>
                <div class="table-cell">产品名称</div>
                <div class="table-cell">数量</div>
                <div class="table-cell">金额</div>
                <div class="table-cell">物流公司</div>
                <div class="table-cell">物流单号</div>
                <div class="table-cell">状态</div>
                <div class="table-cell">收款状态</div>
                <div class="table-cell">发货日期</div>
                <div class="table-cell">操作</div>
            </div>
            ${shipments.map(s => {
                const customer = this.dataStore.getCustomerById(s.customerId);
                const isPaid = s.paymentStatus === '已收款';
                return `
                    <div class="table-row">
                        <div class="table-cell"><strong>${customer?.name || '未知客户'}</strong></div>
                        <div class="table-cell">${s.productName}</div>
                        <div class="table-cell">${s.quantity || '-'}</div>
                        <div class="table-cell">${s.amount ? '¥' + parseFloat(s.amount).toLocaleString() : '-'}</div>
                        <div class="table-cell">${s.logistics}</div>
                        <div class="table-cell">${s.trackingNumber}</div>
                        <div class="table-cell">
                            <span class="badge badge-${this.getShipmentStatusBadgeClass(s.status)}">${s.status}</span>
                        </div>
                        <div class="table-cell">
                            <span class="badge badge-${isPaid ? 'success' : 'warning'}">${s.paymentStatus || '未收款'}</span>
                        </div>
                        <div class="table-cell">${s.date ? this.formatDate(s.date) : '-'}</div>
                        <div class="table-cell table-actions">
                            ${s.imageData ? `<button class="btn-secondary btn-small" onclick="app.viewShipmentImage('${s.id}')">查看图片</button>` : ''}
                            ${!isPaid && s.amount ? `<button class="btn-success btn-small" onclick="app.markAsPaid('${s.id}')">已收款</button>` : ''}
                            <button class="btn-primary btn-small" onclick="app.editShipment('${s.id}')">编辑</button>
                            <button class="btn-danger btn-small" onclick="app.deleteShipmentConfirm('${s.id}')">删除</button>
                        </div>
                    </div>
                `;
            }).join('')}
        `;

        listEl.innerHTML = html;
    }

    openShipmentModal(shipmentId = null) {
        const modal = document.getElementById('shipment-modal');
        const form = document.getElementById('shipment-form');
        form.reset();

        // 清空图片预览
        document.getElementById('shipment-image-preview').innerHTML = '';

        if (shipmentId) {
            const shipment = this.dataStore.getShipmentById(shipmentId);
            if (shipment) {
                const customer = this.dataStore.getCustomerById(shipment.customerId);
                document.getElementById('shipment-modal-title').textContent = '编辑发货';
                document.getElementById('shipment-id').value = shipment.id;
                document.getElementById('shipment-customer-input').value = customer ? customer.name : '';
                document.getElementById('shipment-customer-id').value = shipment.customerId;
                document.getElementById('shipment-product-name').value = shipment.productName;
                document.getElementById('shipment-quantity').value = shipment.quantity || '';
                document.getElementById('shipment-amount').value = shipment.amount || '';
                document.getElementById('shipment-logistics').value = shipment.logistics;
                document.getElementById('shipment-tracking-number').value = shipment.trackingNumber;
                document.getElementById('shipment-status').value = shipment.status;
                document.getElementById('shipment-date').value = shipment.date || '';
                document.getElementById('shipment-notes').value = shipment.notes || '';

                // 显示现有图片
                if (shipment.imageData) {
                    document.getElementById('shipment-image-preview').innerHTML = `
                        <img src="${shipment.imageData}" alt="发货单" style="max-width: 200px; margin-top: 10px; border-radius: 8px;">
                        <p style="margin-top: 5px; font-size: 12px; color: #6b7280;">当前图片（上传新图片将替换）</p>
                    `;
                }
            }
        } else {
            document.getElementById('shipment-modal-title').textContent = '新增发货';
            document.getElementById('shipment-customer-input').value = '';
            document.getElementById('shipment-customer-id').value = '';
            // 设置默认日期为今天
            document.getElementById('shipment-date').valueAsDate = new Date();
        }

        // 设置图片上传预览
        const imageInput = document.getElementById('shipment-image');
        imageInput.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    document.getElementById('shipment-image-preview').innerHTML = `
                        <img src="${event.target.result}" alt="预览" style="max-width: 200px; margin-top: 10px; border-radius: 8px;">
                        <p style="margin-top: 5px; font-size: 12px; color: #6b7280;">新上传的图片</p>
                    `;
                };
                reader.readAsDataURL(file);
            }
        };

        modal.classList.add('active');
    }

    saveShipment() {
        const id = document.getElementById('shipment-id').value;
        const imageInput = document.getElementById('shipment-image');

        const shipmentData = {
            customerId: document.getElementById('shipment-customer-id').value,
            productName: document.getElementById('shipment-product-name').value,
            quantity: document.getElementById('shipment-quantity').value,
            amount: document.getElementById('shipment-amount').value,
            logistics: document.getElementById('shipment-logistics').value,
            trackingNumber: document.getElementById('shipment-tracking-number').value,
            status: document.getElementById('shipment-status').value,
            date: document.getElementById('shipment-date').value,
            notes: document.getElementById('shipment-notes').value
        };

        if (!shipmentData.customerId) {
            this.showNotification('请选择客户', 'error');
            return;
        }

        // 处理图片上传
        if (imageInput.files && imageInput.files[0]) {
            const file = imageInput.files[0];
            const reader = new FileReader();

            reader.onload = (e) => {
                shipmentData.imageData = e.target.result;
                this.completeShipmentSave(id, shipmentData);
            };

            reader.readAsDataURL(file);
        } else {
            // 如果是编辑且没有新上传图片，保留原图片
            if (id) {
                const existingShipment = this.dataStore.getShipmentById(id);
                if (existingShipment && existingShipment.imageData) {
                    shipmentData.imageData = existingShipment.imageData;
                }
            }
            this.completeShipmentSave(id, shipmentData);
        }
    }

    completeShipmentSave(id, shipmentData) {
        if (id) {
            this.dataStore.updateShipment(id, shipmentData);
            this.showNotification('发货记录已更新', 'success');
        } else {
            this.dataStore.addShipment(shipmentData);
            this.showNotification('发货记录已添加', 'success');
        }

        document.getElementById('shipment-modal').classList.remove('active');
        this.renderShipments();
    }

    editShipment(id) {
        this.openShipmentModal(id);
    }

    deleteShipmentConfirm(id) {
        if (confirm('确定要删除这条发货记录吗？')) {
            this.dataStore.deleteShipment(id);
            this.showNotification('发货记录已删除', 'success');
            this.renderShipments();
        }
    }

    viewShipmentImage(id) {
        const shipment = this.dataStore.getShipmentById(id);
        if (shipment && shipment.imageData) {
            const modal = document.getElementById('image-viewer-modal');
            document.getElementById('viewer-image').src = shipment.imageData;
            modal.classList.add('active');
        }
    }

    markAsPaid(id) {
        if (confirm('确认已收到此笔款项？')) {
            this.dataStore.updateShipment(id, { paymentStatus: '已收款' });
            this.showNotification('收款状态已更新', 'success');
            this.renderShipments();
            this.renderDashboard(); // 更新仪表盘统计
        }
    }

    getShipmentStatusBadgeClass(status) {
        const map = {
            '待发货': 'warning',
            '已发货': 'primary',
            '运输中': 'primary',
            '已送达': 'success',
            '已取消': 'danger'
        };
        return map[status] || 'primary';
    }

    // 复制客户信息到剪贴板
    copyCustomerInfo(id) {
        const customer = this.dataStore.getCustomerById(id);
        if (!customer) {
            this.showNotification('客户不存在', 'error');
            return;
        }
        
        // 格式化客户信息
        const info = `客户姓名: ${customer.name}
公司名称: ${customer.company || '无'}
联系电话: ${customer.phone || '无'}
物流公司: ${customer.logistics || '无'}
客户状态: ${customer.status}
地址: ${customer.address || '无'}
备注: ${customer.notes || '无'}`;
        
        // 复制到剪贴板
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(info).then(() => {
                this.showNotification('客户信息已复制到剪贴板', 'success');
            }).catch(err => {
                console.error('复制失败:', err);
                this.fallbackCopyTextToClipboard(info);
            });
        } else {
            this.fallbackCopyTextToClipboard(info);
        }
    }
    
    // 备用复制方法（兼容旧浏览器）
    fallbackCopyTextToClipboard(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.top = '0';
        textArea.style.left = '0';
        textArea.style.width = '2em';
        textArea.style.height = '2em';
        textArea.style.padding = '0';
        textArea.style.border = 'none';
        textArea.style.outline = 'none';
        textArea.style.boxShadow = 'none';
        textArea.style.background = 'transparent';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            const successful = document.execCommand('copy');
            if (successful) {
                this.showNotification('客户信息已复制到剪贴板', 'success');
            } else {
                this.showNotification('复制失败，请手动复制', 'error');
            }
        } catch (err) {
            console.error('复制失败:', err);
            this.showNotification('复制失败，请手动复制', 'error');
        }
        
        document.body.removeChild(textArea);
    }

    getPaymentsData({ searchQuery = null, applyFilters = true } = {}) {
        let payments = [...this.dataStore.getPayments()];
        const normalizedQuery = typeof searchQuery === 'string' ? searchQuery : (this.paymentSearchQuery || '');
        const searchTerm = normalizedQuery.trim().toLowerCase();

        if (applyFilters && searchTerm) {
            payments = payments.filter(p => {
                const customer = p.customerId ? this.dataStore.getCustomerById(p.customerId) : null;
                const name = customer?.name?.toLowerCase() || '';
                const company = customer?.company?.toLowerCase() || '';
                const description = p.description ? p.description.toLowerCase() : '';
                const category = p.category ? p.category.toLowerCase() : '';
                return name.includes(searchTerm) ||
                    company.includes(searchTerm) ||
                    description.includes(searchTerm) ||
                    category.includes(searchTerm);
            });
        }

        if (applyFilters) {
            const typeFilter = document.getElementById('payment-type-filter')?.value || '';
            const dateFrom = document.getElementById('payment-date-from')?.value || '';
            const dateTo = document.getElementById('payment-date-to')?.value || '';

            if (typeFilter) {
                payments = payments.filter(p => p.type === typeFilter);
            }

            if (dateFrom) {
                payments = payments.filter(p => p.date >= dateFrom);
            }

            if (dateTo) {
                payments = payments.filter(p => p.date <= dateTo);
            }
        }

        payments = payments.sort((a, b) => new Date(b.date) - new Date(a.date));

        const totals = payments.reduce((acc, payment) => {
            const amount = parseFloat(payment.amount) || 0;
            if (payment.type === '收款') {
                acc.income += amount;
            } else if (payment.type === '付款') {
                acc.expense += amount;
            }
            return acc;
        }, { income: 0, expense: 0 });

        totals.balance = totals.income - totals.expense;

        return { payments, totals };
    }

    // 收付款管理功能
    renderPayments(searchQuery = null) {
        if (typeof searchQuery === 'string') {
            this.paymentSearchQuery = searchQuery;
        }

        const { payments, totals } = this.getPaymentsData({ searchQuery });

        // 更新统计卡片
        document.getElementById('total-income').textContent = `¥${totals.income.toLocaleString()}`;
        document.getElementById('total-expense').textContent = `¥${totals.expense.toLocaleString()}`;
        document.getElementById('current-balance').textContent = `¥${totals.balance.toLocaleString()}`;

        const listEl = document.getElementById('payments-list');

        if (payments.length === 0) {
            listEl.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">💵</div>
                    <h3>暂无收付款记录</h3>
                    <p>点击"新建收款"或"新建付款"按钮创建第一条记录</p>
                </div>
            `;
            return;
        }

        const html = `
            <div class="table-row header">
                <div class="table-cell">类型</div>
                <div class="table-cell">关联客户</div>
                <div class="table-cell">金额</div>
                <div class="table-cell">类别</div>
                <div class="table-cell">支付方式</div>
                <div class="table-cell">日期</div>
                <div class="table-cell">备注</div>
                <div class="table-cell">操作</div>
            </div>
            ${payments.map(p => {
                const customer = p.customerId ? this.dataStore.getCustomerById(p.customerId) : null;
                return `
                    <div class="table-row">
                        <div class="table-cell">
                            <span class="badge badge-${p.type === '收款' ? 'success' : 'danger'}">${p.type}</span>
                        </div>
                        <div class="table-cell">${customer ? customer.name : '-'}</div>
                        <div class="table-cell"><strong>¥${parseFloat(p.amount).toLocaleString()}</strong></div>
                        <div class="table-cell">${p.category}</div>
                        <div class="table-cell">${p.method || '-'}</div>
                        <div class="table-cell">${this.formatDate(p.date)}</div>
                        <div class="table-cell">${p.description ? p.description.substring(0, 30) + (p.description.length > 30 ? '...' : '') : '-'}</div>
                        <div class="table-cell table-actions">
                            <button class="btn-primary btn-small" onclick="app.editPayment('${p.id}')">编辑</button>
                            <button class="btn-danger btn-small" onclick="app.deletePaymentConfirm('${p.id}')">删除</button>
                        </div>
                    </div>
                `;
            }).join('')}
        `;

        listEl.innerHTML = html;
    }

    openPaymentModal(type = '收款', paymentId = null) {
        const modal = document.getElementById('payment-modal');
        const form = document.getElementById('payment-form');
        form.reset();

        if (!paymentId && this.dataStore.getCustomers().length === 0) {
            this.showNotification('请先添加客户资料后再录入收付款', 'warning');
            return;
        }

        if (paymentId) {
            const payment = this.dataStore.getPaymentById(paymentId);
            if (payment) {
                document.getElementById('payment-modal-title').textContent = payment.type === '收款' ? '编辑收款' : '编辑付款';
                document.getElementById('payment-id').value = payment.id;
                document.getElementById('payment-type').value = payment.type;
                document.getElementById('payment-amount').value = payment.amount;
                document.getElementById('payment-date').value = payment.date;
                document.getElementById('payment-category').value = payment.category;
                document.getElementById('payment-method').value = payment.method || '银行转账';
                document.getElementById('payment-description').value = payment.description || '';

                if (payment.customerId) {
                    const customer = this.dataStore.getCustomerById(payment.customerId);
                    if (customer) {
                        document.getElementById('payment-customer-input').value = customer.name;
                        document.getElementById('payment-customer-id').value = payment.customerId;
                    }
                }
            }
        } else {
            document.getElementById('payment-modal-title').textContent = type === '收款' ? '新建收款' : '新建付款';
            document.getElementById('payment-type').value = type;
            document.getElementById('payment-customer-input').value = '';
            document.getElementById('payment-customer-id').value = '';
            // 设置默认日期为今天
            document.getElementById('payment-date').valueAsDate = new Date();
        }

        modal.classList.add('active');
    }

    savePayment() {
        const id = document.getElementById('payment-id').value;
        const paymentData = {
            type: document.getElementById('payment-type').value,
            customerId: document.getElementById('payment-customer-id').value || null,
            amount: document.getElementById('payment-amount').value,
            date: document.getElementById('payment-date').value,
            category: document.getElementById('payment-category').value,
            method: document.getElementById('payment-method').value,
            description: document.getElementById('payment-description').value
        };

        if (!paymentData.customerId) {
            this.showNotification('请选择关联客户后再保存', 'error');
            return;
        }

        if (!paymentData.amount || paymentData.amount <= 0) {
            this.showNotification('请输入有效金额', 'error');
            return;
        }

        if (!paymentData.category) {
            this.showNotification('请选择类别', 'error');
            return;
        }

        if (id) {
            this.dataStore.updatePayment(id, paymentData);
            this.showNotification('收付款记录已更新', 'success');
        } else {
            this.dataStore.addPayment(paymentData);
            this.showNotification(`${paymentData.type}记录已添加`, 'success');
        }

        document.getElementById('payment-modal').classList.remove('active');
        this.renderPayments();
        this.renderDashboard();
    }

    editPayment(id) {
        const payment = this.dataStore.getPaymentById(id);
        if (payment) {
            this.openPaymentModal(payment.type, id);
        }
    }

    exportPaymentsToExcel() {
        if (typeof XLSX === 'undefined') {
            this.showNotification('Excel 库未加载，请稍后重试', 'error');
            return;
        }

        const scope = document.getElementById('payment-export-scope')?.value || 'filtered';
        const applyFilters = scope !== 'all';
        const { payments, totals } = this.getPaymentsData({ applyFilters });
        const hasData = payments.length > 0;
        const rows = hasData
            ? payments.map(payment => {
                const customer = payment.customerId ? this.dataStore.getCustomerById(payment.customerId) : null;
                return {
                    '类型': payment.type,
                    '客户姓名': customer?.name || '未关联客户',
                    '客户公司': customer?.company || '',
                    '金额 (¥)': parseFloat(payment.amount) || 0,
                    '类别': payment.category || '',
                    '支付方式': payment.method || '',
                    '日期': payment.date || '',
                    '备注': payment.description || ''
                };
            })
            : [{
                '类型': '',
                '客户姓名': '',
                '客户公司': '',
                '金额 (¥)': 0,
                '类别': '',
                '支付方式': '',
                '日期': '',
                '备注': '暂无收付款数据，请先录入后再导出'
            }];

        const workbook = XLSX.utils.book_new();
        const worksheet = XLSX.utils.json_to_sheet(rows);
        worksheet['!cols'] = [
            { wch: 10 },
            { wch: 20 },
            { wch: 20 },
            { wch: 12 },
            { wch: 15 },
            { wch: 15 },
            { wch: 15 },
            { wch: 40 }
        ];

        const summarySheet = XLSX.utils.aoa_to_sheet([
            ['导出范围', scope === 'all' ? '全部数据' : '当前筛选结果'],
            ['导出时间', new Date().toLocaleString()],
            ['总收款 (¥)', totals.income],
            ['总付款 (¥)', totals.expense],
            ['余额 (¥)', totals.balance]
        ]);

        XLSX.utils.book_append_sheet(workbook, worksheet, '收付款明细');
        XLSX.utils.book_append_sheet(workbook, summarySheet, '统计概览');

        const filename = scope === 'all' ? '收付款-全部数据.xlsx' : '收付款-筛选数据.xlsx';
        XLSX.writeFile(workbook, filename);
        const notifyType = hasData ? 'success' : 'warning';
        const notifyMsg = hasData ? '收付款数据已导出' : '暂无记录，已导出空模板';
        this.showNotification(notifyMsg, notifyType);
    }

    deletePaymentConfirm(id) {
        if (confirm('确定要删除这条收付款记录吗？')) {
            this.dataStore.deletePayment(id);
            this.showNotification('收付款记录已删除', 'success');
            this.renderPayments();
            this.renderDashboard();
        }
    }

}

// 初始化应用
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new CRMApp();
});
