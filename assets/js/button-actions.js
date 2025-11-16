/**
 * 客户公共关系管理系统 - 按钮交互功能
 * 为系统中所有按钮添加完善的交互逻辑
 */

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有按钮交互
    initAllButtonActions();
});

/**
 * 初始化所有按钮交互
 */
function initAllButtonActions() {
    // 初始化导航按钮
    initNavigationButtons();
    
    // 初始化数据卡片点击
    initDataCards();
    
    // 初始化表单按钮
    initFormButtons();
    
    // 初始化表格操作按钮
    initTableActionButtons();
    
    // 初始化筛选器按钮
    initFilterButtons();
    
    // 初始化分页按钮
    initPaginationButtons();
    
    // 初始化设置选项卡
    initSettingsTabs();
    
    // 初始化系统功能按钮
    initSystemButtons();
    
    // 初始化通知和消息按钮
    initNotificationButtons();
    
    // 初始化移动端菜单按钮
    initMobileMenuButton();
    
    // 初始化导入导出按钮
    initImportExportButtons();
    
    // 初始化特殊功能按钮
    initSpecialActionButtons();
}

/**
 * 初始化导航按钮
 */
function initNavigationButtons() {
    // 侧边导航菜单
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const module = this.getAttribute('data-module');
            navigateTo(module);
            
            // 添加导航动画效果
            this.classList.add('bg-primary', 'bg-opacity-10', 'text-primary');
            setTimeout(() => {
                this.classList.remove('bg-primary', 'bg-opacity-10', 'text-primary');
            }, 300);
        });
    });
    
    // 用户退出按钮
    const logoutButton = document.querySelector('.fa-sign-out').parentElement;
    if (logoutButton) {
        logoutButton.addEventListener('click', function() {
            if (confirm('确定确定要退出登录吗？')) {
                showNotification('已安全退出登录');
                // 实际应用中这里跳转到登录页面
                setTimeout(() => {
                    alert('跳将被重定向到登录页面');
                }, 1500);
            }
        });
    }
}

/**
 * 初始化数据卡片点击
 */
function initDataCards() {
    const dataCards = document.querySelectorAll('.card.cursor-pointer');
    dataCards.forEach(card => {
        card.addEventListener('click', function() {
            // 添加点击效果
            this.classList.add('scale-95');
            setTimeout(() => {
                this.classList.remove('scale-95');
            }, 200);
            
            // 如果有onclick属性，执行它
            if (this.hasAttribute('onclick')) {
                eval(this.getAttribute('onclick'));
            }
        });
    });
}

/**
 * 显示模态框
 * @param {string} title - 模态框标题
 * @param {string} content - 模态框内容（HTML格式）
 */
function showModal(title, content) {
    // 检查是否已存在模态框容器
    let modalContainer = document.getElementById('modal-container');
    let modal = document.getElementById('modal');
    
    // 如果不存在，创建模态框元素
    if (!modalContainer) {
        modalContainer = document.createElement('div');
        modalContainer.id = 'modal-container';
        modalContainer.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center hidden';
        
        modal = document.createElement('div');
        modal.id = 'modal';
        modal.className = 'bg-white rounded-lg shadow-xl w-full max-w-md mx-4 scale-95 opacity-0 transform transition-all duration-300';
        
        modalContainer.appendChild(modal);
        document.body.appendChild(modalContainer);
    }
    
    // 设置模态框内容
    modal.innerHTML = `
        <div class="p-5 border-b">
            <div class="flex justify-between items-center">
                <h3 class="text-lg font-medium text-gray-900">${title}</h3>
                <button id="close-modal" class="text-gray-400 hover:text-gray-500">
                    <i class="fa fa-times"></i>
                </button>
            </div>
        </div>
        <div class="p-5">
            ${content}
        </div>
        <div class="p-5 border-t flex justify-end gap-3">
            <button id="cancel-modal" class="btn btn-sm btn-outline">取消</button>
            <button id="confirm-modal" class="btn btn-sm btn-primary">确定</button>
        </div>
    `;
    
    // 显示模态框
    modalContainer.classList.remove('hidden');
    // 禁止背景滚动
    document.body.style.overflow = 'hidden';
    
    // 触发动画
    setTimeout(() => {
        modal.classList.remove('scale-95', 'opacity-0');
        modal.classList.add('scale-100', 'opacity-100');
    }, 10);
    
    // 绑定关闭事件
    document.getElementById('close-modal').addEventListener('click', hideModal);
    document.getElementById('cancel-modal').addEventListener('click', hideModal);
    
    // 绑定确认事件
    document.getElementById('confirm-modal').addEventListener('click', function() {
        // 获取模态框中的表单
        const form = modal.querySelector('form, .space-y-4');
        
        // 如果存在表单，进行验证
        if (form) {
            // 检查是否包含必填字段
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('border-red-500');
                } else {
                    field.classList.remove('border-red-500');
                }
            });
            
            if (!isValid) {
                showNotification('请填写所有必填字段', 'error');
                return;
            }
        }
        
        // 确定操作
        showNotification('操作成功', 'success');
        hideModal();
    });
}

// 初始化所有按钮
window.addEventListener('DOMContentLoaded', function() {
    initNavButtons();
    initDataCards();
    initFormButtons();
    initTableActionButtons();
    initFilterButtons();
    initPaginationButtons();
    initSettingsTabs();
    initSystemButtons();
    initNotificationButtons();
    initMobileMenuButton();
});

/**
 * 初始化表单按钮
 */
function initFormButtons() {
    // 所有表单提交按钮
    const submitButtons = document.querySelectorAll('button[type="submit"]');
    submitButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 获取表单元素
            const form = this.closest('form');
            
            // 首先进行表单验证
            if (form && !validateForm(form)) {
                showNotification('请检查并填写所有必填字段', 'error');
                return;
            }
            
            // 添加加载状态
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fa fa-spinner fa-spin"></i> 提交中...';
            this.disabled = true;
            
            // 模拟表单提交
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                
                // 根据表单类型显示不同的成功消息
                if (form) {
                    let successMessage = '提交成功';
                    
                    // 根据表单ID或内容确定表单类型
                    if (form.id.includes('password')) {
                        successMessage = '密码更新成功';
                        setTimeout(() => {
                            showNotification('请使用新密码重新登录', 'info');
                        }, 1500);
                    } else if (form.id.includes('profile')) {
                        successMessage = '个人资料更新成功';
                    } else if (form.id.includes('settings')) {
                        successMessage = '系统设置已保存';
                    } else if (form.id.includes('filter')) {
                        successMessage = '筛选条件已应用';
                    }
                    
                    showNotification(successMessage);
                    
                    // 重置表单（可选）
                    if (form.dataset.autoReset === 'true') {
                        form.reset();
                    }
                    
                    // 关闭模态框（如果在模态框中）
                    if (this.closest('#modal')) {
                        hideModal();
                    }
                } else {
                    showNotification('操作成功');
                }
            }, 1500);
        });
    });
    
    // 取消按钮
    const cancelButtons = document.querySelectorAll('.btn-outline');
    cancelButtons.forEach(button => {
        if (button.textContent.includes('取消') || button.id === 'cancel-modal') {
            button.addEventListener('click', function() {
                // 如果在模态框中，关闭模态框
                if (this.closest('#modal')) {
                    hideModal();
                } 
                // 如果在表单中，重置表单
                else if (this.closest('form')) {
                    const form = this.closest('form');
                    form.reset();
                    showNotification('表单已重置');
                }
            });
        }
    });
    
    // 文件上传按钮
    const fileUploadButtons = document.querySelectorAll('input[type="file"]');
    fileUploadButtons.forEach(input => {
        input.addEventListener('change', function() {
            const fileName = this.files[0]?.name || '';
            if (fileName) {
                // 查找显示文件名的元素
                const fileNameElement = this.closest('.form-group')?.querySelector('.file-name');
                if (fileNameElement) {
                    fileNameElement.textContent = fileName;
                }
                showNotification(`已选择文件: ${fileName}`, 'info');
            }
        });
    });
}

/**
 * 初始化表格操作按钮
 */
function initTableActionButtons() {
    // 跟进按钮
    const followButtons = document.querySelectorAll('button[title="跟进"]');
    followButtons.forEach(button => {
        button.addEventListener('click', function() {
            const customerName = this.closest('tr')?.querySelector('.text-sm.font-medium')?.textContent || '未知客户';
            showModal('添加跟进记录', `为客户 <strong>${customerName}</strong> 添加跟进记录`);
        });
    });
    
    // 寄样按钮
    const sampleButtons = document.querySelectorAll('button[title="寄样"]');
    sampleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const customerName = this.closest('tr')?.querySelector('.text-sm.font-medium')?.textContent || '未知客户';
            showModal('添加寄样记录', `为客户 <strong>${customerName}</strong> 添加寄样记录`);
        });
    });
    
    // 发货按钮
    const shipmentButtons = document.querySelectorAll('button[title="发货"]');
    shipmentButtons.forEach(button => {
        button.addEventListener('click', function() {
            const customerName = this.closest('tr')?.querySelector('.text-sm.font-medium')?.textContent || '未知客户';
            showModal('添加发货记录', `为客户 <strong>${customerName}</strong> 添加发货记录`);
        });
    });
    
    // 查看按钮
    const viewButtons = document.querySelectorAll('button[title="查看"]');
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const recordId = this.closest('tr')?.querySelector('td:first-child')?.textContent || '未知记录';
            showModal('查看详情', `查看记录 <strong>${recordId}</strong> 的详细信息`);
        });
    });
    
    // 物流按钮
    const logisticsButtons = document.querySelectorAll('button[title="物流"]');
    logisticsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const trackingNumber = this.closest('tr')?.querySelector('td:nth-child(5)')?.textContent || '未知单号';
            showModal('物流跟踪', `跟踪物流单号: <strong>${trackingNumber}</strong>`);
        });
    });
    
    // 标记为已寄出按钮
    const sendButtons = document.querySelectorAll('button[title="寄出"]');
    sendButtons.forEach(button => {
        button.addEventListener('click', function() {
            const row = this.closest('tr');
            if (!row) return;
            
            const recordId = row.querySelector('td:first-child')?.textContent || '未知记录';
            
            // 添加加载状态
            const originalIcon = this.innerHTML;
            this.innerHTML = '<i class="fa fa-spinner fa-spin"></i>';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = originalIcon;
                this.disabled = false;
                
                const badgeElement = row.querySelector('.badge');
                if (badgeElement) {
                    badgeElement.className = 'badge badge-info';
                    badgeElement.textContent = '已寄出';
                }
                showNotification(`寄样记录 ${recordId} 已标记为已寄出`);
            }, 1000);
        });
    });
    
    // 处理异常按钮
    const handleButtons = document.querySelectorAll('button[title="处理"]');
    handleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const recordId = this.closest('tr')?.querySelector('td:first-child')?.textContent || '未知记录';
            showModal('处理异常', `处理寄样记录 <strong>${recordId}</strong> 的异常情况`);
        });
    });
    
    // 编辑按钮
    const editButtons = document.querySelectorAll('button[title="编辑"]');
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const recordId = this.closest('tr')?.querySelector('td:first-child')?.textContent || '客户信息';
            showModal('编辑记录', `编辑 <strong>${recordId}</strong> 的信息`);
        });
    });
    
    // 查看全部按钮
    const viewAllButtons = document.querySelectorAll('.text-primary.hover\\:text-primary\\/80, button:text-primary');
    viewAllButtons.forEach(button => {
        button.addEventListener('click', function() {
            showNotification('正在加载更多数据...');
            // 模拟加载更多数据
            setTimeout(() => {
                showNotification('数据加载完成', 'success');
            }, 1500);
        });
    });
    
    // 确保所有表格按钮都有图标和更好的交互效果
    const tableButtons = document.querySelectorAll('table button');
    tableButtons.forEach(button => {
        // 如果按钮没有图标，添加默认图标
        if (!button.querySelector('i')) {
            const title = button.getAttribute('title');
            let iconClass = 'fa-circle-o';
            
            switch(title) {
                case '跟进': iconClass = 'fa-phone'; break;
                case '寄样': iconClass = 'fa-paper-plane'; break;
                case '发货': iconClass = 'fa-truck'; break;
                case '查看': iconClass = 'fa-eye'; break;
                case '编辑': iconClass = 'fa-pencil'; break;
                case '物流': iconClass = 'fa-truck'; break;
                case '寄出': iconClass = 'fa-check'; break;
                case '处理': iconClass = 'fa-exclamation-triangle'; break;
            }
            
            button.innerHTML = `<i class="fa ${iconClass}"></i>`;
        }
        
        // 添加悬停效果
        button.classList.add('transition-all-300');
        
        // 添加点击反馈
        button.addEventListener('mousedown', function() {
            this.classList.add('scale-95');
        });
        
        button.addEventListener('mouseup', function() {
            this.classList.remove('scale-95');
        });
        
        button.addEventListener('mouseleave', function() {
            this.classList.remove('scale-95');
        });
    });
}

/**
 * 初始化筛选器按钮
 */
// 在initFilterButtons函数中添加时间筛选按钮功能
function initFilterButtons() {
    const filterButtons = document.querySelectorAll('.btn-filter');
    const resetButtons = document.querySelectorAll('.btn-reset');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 添加加载状态
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fa fa-spinner fa-spin"></i> 筛选中...';
            this.disabled = true;
            
            // 获取所有筛选条件
            const filterInputs = document.querySelectorAll('.filter-input, select.filter-select');
            let hasActiveFilter = false;
            
            filterInputs.forEach(input => {
                if (input.value.trim()) {
                    hasActiveFilter = true;
                }
            });
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                
                if (hasActiveFilter) {
                    showNotification('筛选条件已应用', 'info');
                    // 高亮显示活动筛选条件
                    filterInputs.forEach(input => {
                        if (input.value.trim()) {
                            input.classList.add('ring-2', 'ring-blue-300');
                            setTimeout(() => {
                                input.classList.remove('ring-2', 'ring-blue-300');
                            }, 2000);
                        }
                    });
                } else {
                    showNotification('请输入筛选条件', 'warning');
                }
            }, 1000);
        });
    });
    
    resetButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 重置所有筛选框和下拉选择框
            const filterInputs = document.querySelectorAll('.filter-input, select.filter-select');
            const datePickers = document.querySelectorAll('input[type="date"]');
            const checkboxes = document.querySelectorAll('input[type="checkbox"]');
            const radioButtons = document.querySelectorAll('input[type="radio"]');
            
            filterInputs.forEach(input => {
                input.value = '';
            });
            
            datePickers.forEach(picker => {
                picker.value = '';
            });
            
            checkboxes.forEach(checkbox => {
                checkbox.checked = false;
            });
            
            radioButtons.forEach(radio => {
                radio.checked = false;
            });
            
            showNotification('所有筛选条件已重置', 'success');
        });
    });
    
    // 初始化时间筛选按钮（月度、季度、年度）
    const timeFilterButtons = document.querySelectorAll('.time-filter-btn');
    timeFilterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除其他按钮的选中状态
            timeFilterButtons.forEach(btn => {
                btn.classList.remove('bg-primary', 'text-white');
                btn.classList.add('bg-gray-100', 'text-gray-700');
            });
            
            // 设置当前按钮为选中状态
            this.classList.remove('bg-gray-100', 'text-gray-700');
            this.classList.add('bg-primary', 'text-white');
            
            // 添加加载状态
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fa fa-spinner fa-spin mr-1"></i>' + originalText;
            
            // 根据按钮文本确定筛选范围
            let filterType = '';
            if (this.textContent.includes('月度')) {
                filterType = '月度';
            } else if (this.textContent.includes('季度')) {
                filterType = '季度';
            } else if (this.textContent.includes('年度')) {
                filterType = '年度';
            }
            
            setTimeout(() => {
                this.innerHTML = originalText;
                showNotification(`${filterType}数据已加载`, 'success');
            }, 800);
        });
    });
}

// 增强的分页按钮功能
function initPaginationButtons() {
    const pageButtons = document.querySelectorAll('.page-btn');
    
    pageButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 检查是否为禁用状态
            if (this.disabled) {
                return;
            }
            
            // 移除数字页码按钮的活动状态
            document.querySelectorAll('.page-btn:not(.page-nav)').forEach(btn => {
                btn.classList.remove('bg-primary', 'text-white');
                btn.classList.add('bg-gray-100', 'text-gray-700');
            });
            
            // 设置当前数字页码按钮为活动状态（如果不是导航按钮）
            if (!this.classList.contains('page-nav')) {
                this.classList.remove('bg-gray-100', 'text-gray-700');
                this.classList.add('bg-primary', 'text-white');
            }
            
            // 添加加载状态
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fa fa-spinner fa-spin"></i>';
            
            // 获取页码信息
            let pageInfo = '';
            let newPage = 1;
            
            if (this.textContent.includes('上一页')) {
                pageInfo = '上一页';
                // 找到当前活动的页码
                const activePage = document.querySelector('.page-btn.bg-primary');
                if (activePage && activePage.textContent.trim() !== '1') {
                    newPage = parseInt(activePage.textContent.trim()) - 1;
                }
            } else if (this.textContent.includes('下一页')) {
                pageInfo = '下一页';
                // 找到当前活动的页码
                const activePage = document.querySelector('.page-btn.bg-primary');
                if (activePage) {
                    const maxPage = Array.from(pageButtons)
                        .filter(btn => !btn.classList.contains('page-nav') && !isNaN(parseInt(btn.textContent.trim())))
                        .map(btn => parseInt(btn.textContent.trim()))
                        .reduce((a, b) => Math.max(a, b), 1);
                    
                    if (parseInt(activePage.textContent.trim()) < maxPage) {
                        newPage = parseInt(activePage.textContent.trim()) + 1;
                    }
                }
            } else {
                pageInfo = this.textContent.trim();
                newPage = parseInt(pageInfo);
            }
            
            setTimeout(() => {
                this.innerHTML = originalText;
                showNotification(`已加载第 ${newPage} 页`, 'success');
                
                // 更新分页导航按钮状态
                updatePaginationNavState(newPage);
                
                // 模拟表格数据更新动画
                const tableRows = document.querySelectorAll('.table-row-hover');
                tableRows.forEach((row, index) => {
                    setTimeout(() => {
                        row.classList.add('opacity-50');
                        setTimeout(() => {
                            row.classList.remove('opacity-50');
                        }, 300);
                    }, index * 50);
                });
            }, 800);
        });
    });
}

// 添加分页导航状态更新函数
function updatePaginationNavState(currentPage) {
    const prevButton = document.querySelector('.page-btn.page-nav:first-child');
    const nextButton = document.querySelector('.page-btn.page-nav:last-child');
    const pageButtons = document.querySelectorAll('.page-btn:not(.page-nav)');
    
    // 找到最大页码
    const maxPage = Array.from(pageButtons)
        .map(btn => parseInt(btn.textContent.trim()))
        .reduce((a, b) => Math.max(a, b), 1);
    
    // 更新上一页按钮状态
    if (prevButton) {
        if (currentPage === 1) {
            prevButton.disabled = true;
            prevButton.classList.add('opacity-50', 'cursor-not-allowed');
        } else {
            prevButton.disabled = false;
            prevButton.classList.remove('opacity-50', 'cursor-not-allowed');
        }
    }
    
    // 更新下一页按钮状态
    if (nextButton) {
        if (currentPage >= maxPage) {
            nextButton.disabled = true;
            nextButton.classList.add('opacity-50', 'cursor-not-allowed');
        } else {
            nextButton.disabled = false;
            nextButton.classList.remove('opacity-50', 'cursor-not-allowed');
        }
    }
}

/**
 * 表单验证函数
 * @param {HTMLFormElement} form - 要验证的表单元素
 * @returns {boolean} - 验证是否通过
 */
function validateForm(form) {
    let isValid = true;
    
    // 清除之前的错误样式
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.classList.remove('border-red-500');
    });
    
    // 验证必填字段
    const requiredFields = form.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.classList.add('border-red-500');
            showNotification(`请填写${field.labels?.[0]?.textContent || '必填字段'}`, 'error');
        }
    });
    
    // 验证电子邮件
    const emailFields = form.querySelectorAll('input[type="email"]');
    emailFields.forEach(field => {
        if (field.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
            isValid = false;
            field.classList.add('border-red-500');
            showNotification('请输入有效的电子邮件地址', 'error');
        }
    });
    
    // 验证手机号码
    const phoneFields = form.querySelectorAll('input[type="tel"]');
    phoneFields.forEach(field => {
        if (field.value.trim() && !/^1[3-9]\d{9}$/.test(field.value)) {
            isValid = false;
            field.classList.add('border-red-500');
            showNotification('请输入有效的手机号码', 'error');
        }
    });
    
    // 验证密码一致性（如果存在确认密码字段）
    const passwordField = form.querySelector('input[id*="password"][type="password"]:not([id*="confirm"])');
    const confirmPasswordField = form.querySelector('input[id*="confirm"][type="password"]');
    
    if (passwordField && confirmPasswordField) {
        if (passwordField.value !== confirmPasswordField.value) {
            isValid = false;
            confirmPasswordField.classList.add('border-red-500');
            showNotification('两次输入的密码不一致', 'error');
        }
    }
    
    return isValid;
}

/**
 * 初始化设置选项卡
 */
function initSettingsTabs() {
    const tabButtons = document.querySelectorAll('#settings-tabs button');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有按钮的活动状态
            tabButtons.forEach(btn => {
                btn.classList.remove('border-primary', 'text-primary', 'active');
                btn.classList.add('border-transparent', 'hover:text-gray-600', 'hover:border-gray-300');
            });
            
            // 设置当前按钮为活动状态
            this.classList.remove('border-transparent', 'hover:text-gray-600', 'hover:border-gray-300');
            this.classList.add('border-primary', 'text-primary', 'active');
            
            // 隐藏所有内容面板
            tabPanes.forEach(pane => {
                pane.classList.add('hidden');
                pane.classList.remove('active');
            });
            
            // 显示对应内容面板
            const tabId = this.getAttribute('data-tab');
            const activePane = document.getElementById(`${tabId}-content`);
            if (activePane) {
                activePane.classList.remove('hidden');
                activePane.classList.add('active');
            }
            
            // 添加过渡动画
            const settingsModule = document.getElementById('settings-module');
            if (settingsModule) {
                settingsModule.classList.add('opacity-50');
                setTimeout(() => {
                    settingsModule.classList.remove('opacity-50');
                }, 200);
            }
        });
    });
}

/**
 * 初始化系统功能按钮
 */
function initSystemButtons() {
    // 更换头像按钮
    const changeAvatarButtons = document.querySelectorAll('button:has(.fa-upload):contains(更换头像)');
    changeAvatarButtons.forEach(button => {
        button.addEventListener('click', function() {
            const hiddenInput = document.createElement('input');
            hiddenInput.type = 'file';
            hiddenInput.accept = 'image/jpeg,image/png';
            hiddenInput.style.display = 'none';
            
            hiddenInput.addEventListener('change', function() {
                if (this.files && this.files[0]) {
                    const file = this.files[0];
                    
                    // 检查文件大小（2MB限制）
                    if (file.size > 2 * 1024 * 1024) {
                        showNotification('文件大小不能超过2MB', 'error');
                        return;
                    }
                    
                    showNotification('正在上传头像...', 'info');
                    
                    // 模拟上传过程
                    setTimeout(() => {
                        // 更新头像显示（如果有）
                        const avatarElement = this.closest('.card')?.querySelector('.rounded-full');
                        if (avatarElement && avatarElement.classList.contains('bg-primary')) {
                            // 简单更新为文件名首字母
                            const initial = file.name.charAt(0).toUpperCase();
                            avatarElement.textContent = initial;
                        }
                        
                        showNotification('头像上传成功', 'success');
                    }, 1500);
                }
            });
            
            // 触发文件选择
            document.body.appendChild(hiddenInput);
            hiddenInput.click();
            document.body.removeChild(hiddenInput);
        });
    });
    
    // 立即备份按钮
    const backupButtons = document.querySelectorAll('button:has(.fa-save):contains(立即备份)');
    backupButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 添加加载状态
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fa fa-spinner fa-spin"></i> 备份中...';
            this.disabled = true;
            
            showNotification('正在执行数据备份，请不要关闭页面...', 'info');
            
            // 模拟备份过程
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                
                const now = new Date();
                const backupFileName = `backup_${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}.bak`;
                
                showNotification(`数据备份成功，文件名：${backupFileName}`, 'success');
                
                // 添加到最近备份列表
                const backupList = document.querySelector('.space-y-2');
                if (backupList) {
                    const newBackupItem = document.createElement('div');
                    newBackupItem.className = 'flex items-center justify-between p-2 border border-gray-200 rounded-lg';
                    newBackupItem.innerHTML = `
                        <div>
                            <p class="text-sm font-medium text-gray-800">${backupFileName}</p>
                            <p class="text-xs text-gray-500">${now.toLocaleString('zh-CN')}</p>
                        </div>
                        <button class="btn btn-sm btn-outline">
                            <i class="fa fa-upload"></i>
                            <span>恢复</span>
                        </button>
                    `;
                    
                    // 添加到列表顶部
                    backupList.insertBefore(newBackupItem, backupList.firstChild);
                    
                    // 为新添加的恢复按钮绑定事件
                    newBackupItem.querySelector('button').addEventListener('click', handleRestoreBackup);
                }
            }, 3000);
        });
    });
    
    // 恢复按钮
    const restoreButtons = document.querySelectorAll('button:has(.fa-upload):contains(恢复)');
    restoreButtons.forEach(button => {
        button.addEventListener('click', handleRestoreBackup);
    });
    
    // 保存设置按钮
    const saveSettingsButtons = document.querySelectorAll('button:contains(保存设置)');
    saveSettingsButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 添加加载状态
            const originalText = this.textContent;
            this.innerHTML = '<i class="fa fa-spinner fa-spin mr-1"></i> 保存中...';
            this.disabled = true;
            
            // 收集设置数据
            const settings = {};
            
            // 收集系统参数配置
            const selectInputs = this.closest('.card')?.querySelectorAll('select');
            if (selectInputs) {
                selectInputs.forEach(select => {
                    settings[select.name || select.id] = select.value;
                });
            }
            
            // 收集通知设置
            const checkboxes = this.closest('.card')?.querySelectorAll('input[type="checkbox"]');
            if (checkboxes) {
                checkboxes.forEach(checkbox => {
                    settings[checkbox.name || checkbox.id] = checkbox.checked;
                });
            }
            
            // 模拟保存过程
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                
                showNotification('系统设置保存成功', 'success');
                
                // 可以在这里添加设置已保存的视觉反馈
                const card = this.closest('.card');
                if (card) {
                    card.classList.add('ring-2', 'ring-green-500');
                    setTimeout(() => {
                        card.classList.remove('ring-2', 'ring-green-500');
                    }, 2000);
                }
            }, 1500);
        });
    });
}

/**
 * 处理恢复备份操作
 */
function handleRestoreBackup() {
    const backupFileName = this.closest('.flex.items-center.justify-between')?.querySelector('.text-sm.font-medium')?.textContent;
    
    if (confirm(`确定要恢复备份文件 "${backupFileName}" 吗？这将覆盖当前数据！`)) {
        // 添加加载状态
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fa fa-spinner fa-spin"></i> 恢复中...';
        this.disabled = true;
        
        showNotification(`正在从 ${backupFileName} 恢复数据...`, 'info');
        
        // 模拟恢复过程
        setTimeout(() => {
            this.innerHTML = originalText;
            this.disabled = false;
            
            showNotification('数据恢复成功', 'success');
            
            // 可以在这里添加页面刷新或数据重新加载的逻辑
            setTimeout(() => {
                showNotification('系统将在3秒后刷新以应用恢复的数据', 'info');
                setTimeout(() => {
                    location.reload();
                }, 3000);
            }, 1000);
        }, 4000);
    }
}

/**
 * 初始化导入导出按钮
 */
function initImportExportButtons() {
    // 导出按钮
    const exportButtons = document.querySelectorAll('button:has(.fa-download), button:contains(导出)');
    exportButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 确定导出类型
            let exportType = '数据';
            if (this.closest('#address-book-module')) {
                exportType = '客户数据';
            } else if (this.closest('#follow-up-module')) {
                exportType = '跟进记录';
            } else if (this.closest('#sample-module')) {
                exportType = '寄样记录';
            } else if (this.closest('#shipment-module')) {
                exportType = '发货记录';
            }
            
            // 添加加载状态
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fa fa-spinner fa-spin mr-1"></i> 导出中...';
            this.disabled = true;
            
            showNotification(`正在导出${exportType}...`, 'info');
            
            // 模拟导出过程
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                
                showNotification(`${exportType}导出成功`, 'success');
                
                // 可以在这里添加文件下载的模拟
                if (this.closest('#data-content')) {
                    const formatSelect = document.querySelector('input[name="export-format"]:checked');
                    const format = formatSelect ? formatSelect.nextElementSibling.textContent : 'Excel';
                    showNotification(`将下载为${format}格式文件`, 'info');
                }
            }, 2000);
        });
    });
    
    // 导入按钮
    const importButtons = document.querySelectorAll('button:contains(导入)');
    importButtons.forEach(button => {
        button.addEventListener('click', function() {
            showModal('数据导入', `
                <div class="space-y-4">
                    <div>
                        <label class="form-label">选择文件</label>
                        <input type="file" id="import-file" class="form-input" accept=".xlsx,.xls,.csv">
                        <p class="text-xs text-gray-500 mt-1">支持 Excel、CSV 格式文件</p>
                    </div>
                    <div>
                        <label class="form-label">导入选项</label>
                        <div class="space-y-2">
                            <label class="flex items-center gap-2">
                                <input type="radio" name="import-option" value="new" checked>
                                <span>新增数据</span>
                            </label>
                            <label class="flex items-center gap-2">
                                <input type="radio" name="import-option" value="update">
                                <span>更新现有数据</span>
                            </label>
                            <label class="flex items-center gap-2">
                                <input type="radio" name="import-option" value="new-update">
                                <span>新增并更新</span>
                            </label>
                        </div>
                    </div>
                    <div>
                        <label class="form-label">字段映射</label>
                        <p class="text-sm text-gray-500">导入后系统将自动进行字段映射，您可以在导入后查看并调整</p>
                    </div>
                </div>
            `);
            
            // 为模态框中的确定按钮添加特定逻辑
            const confirmButton = document.getElementById('confirm-modal');
            confirmButton.addEventListener('click', function importConfirmHandler() {
                const fileInput = document.getElementById('import-file');
                if (!fileInput.files || !fileInput.files[0]) {
                    showNotification('请选择要导入的文件', 'error');
                    return;
                }
                
                const file = fileInput.files[0];
                showNotification(`正在导入文件：${file.name}`, 'info');
                
                // 模拟导入过程
                setTimeout(() => {
                    showNotification('文件导入成功', 'success');
                    hideModal();
                    
                    // 移除临时事件监听器
                    confirmButton.removeEventListener('click', importConfirmHandler);
                }, 3000);
            });
        });
    });
}

/**
 * 初始化特殊功能按钮
 */
function initSpecialActionButtons() {
    // 基础数据维护编辑按钮
    const baseDataEditButtons = document.querySelectorAll('.form-input + button:has(.fa-edit)');
    baseDataEditButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.previousElementSibling;
            if (input) {
                if (input.disabled) {
                    // 启用编辑
                    input.disabled = false;
                    this.innerHTML = '<i class="fa fa-check"></i>';
                    this.classList.add('text-green-600');
                } else {
                    // 保存编辑
                    input.disabled = true;
                    this.innerHTML = '<i class="fa fa-edit"></i>';
                    this.classList.remove('text-green-600');
                    
                    showNotification('基础数据已更新', 'success');
                }
            }
        });
        
        // 初始化时禁用输入框
        const input = button.previousElementSibling;
        if (input) {
            input.disabled = true;
        }
    });
    
    // 开关按钮功能增强
    const toggleSwitches = document.querySelectorAll('input[type="checkbox"] + .w-11');
    toggleSwitches.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const checkbox = this.previousElementSibling;
            if (checkbox) {
                const wasChecked = checkbox.checked;
                checkbox.checked = !wasChecked;
                
                // 显示切换状态的通知
                const settingName = this.closest('.flex.items-center.justify-between')?.querySelector('.text-sm.font-medium')?.textContent || '设置';
                showNotification(`${settingName}已${checkbox.checked ? '开启' : '关闭'}`, 'info');
            }
        });
    });
    
    // 搜索按钮功能
    const searchButtons = document.querySelectorAll('.fa-search');
    searchButtons.forEach(button => {
        const input = button.closest('div')?.querySelector('input');
        if (input) {
            button.parentElement.addEventListener('click', function() {
                if (input.value.trim()) {
                    // 添加搜索动画
                    this.classList.add('animate-pulse');
                    setTimeout(() => {
                        this.classList.remove('animate-pulse');
                    }, 500);
                    
                    showNotification(`正在搜索: ${input.value}`, 'info');
                    
                    // 模拟搜索延迟
                    setTimeout(() => {
                        showNotification(`搜索完成，找到相关结果`, 'success');
                    }, 1000);
                } else {
                    showNotification('请输入搜索关键词', 'warning');
                }
            });
            
            // 添加回车键搜索
            input.addEventListener('keyup', function(e) {
                if (e.key === 'Enter') {
                    button.parentElement.click();
                }
            });
        }
    });
    
    // 图表周期切换按钮
    const chartPeriodButtons = document.querySelectorAll('.bg-gray-100.text-gray-700.rounded-md');
    chartPeriodButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除其他按钮的选中状态
            chartPeriodButtons.forEach(btn => {
                btn.classList.remove('bg-primary', 'text-white');
                btn.classList.add('bg-gray-100', 'text-gray-700');
            });
            
            // 设置当前按钮为选中状态
            this.classList.remove('bg-gray-100', 'text-gray-700');
            this.classList.add('bg-primary', 'text-white');
            
            // 添加加载状态
            const originalText = this.textContent;
            this.innerHTML = '<i class="fa fa-spinner fa-spin mr-1"></i>' + originalText;
            
            // 获取图表元素
            const businessTrendChart = document.getElementById('businessTrendChart');
            
            if (businessTrendChart) {
                // 模拟图表更新
                setTimeout(() => {
                    this.innerHTML = originalText;
                    showNotification(`已加载${originalText.trim()}数据`, 'success');
                    
                    // 可以在这里添加实际的图表数据更新逻辑
                    // 例如：updateChartData(businessTrendChart, originalText.trim());
                }, 800);
            }
        });
    });
}

/**
 * 隐藏通知
 * @param {HTMLElement} notification - 通知元素
 */
function hideNotification(notification) {
    notification.classList.add('translate-x-full', 'opacity-0');
    setTimeout(() => {
        if (document.body.contains(notification)) {
            document.body.removeChild(notification);
        }
    }, 300);
}

// 增强模态框确认按钮功能
function showModal(title, content) {
    // 检查是否已存在模态框容器
    let modalContainer = document.getElementById('modal-container');
    if (!modalContainer) {
        // 创建模态框容器
        modalContainer = document.createElement('div');
        modalContainer.id = 'modal-container';
        modalContainer.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 hidden';
        document.body.appendChild(modalContainer);
        
        // 创建模态框
        const modal = document.createElement('div');
        modal.className = 'bg-white rounded-xl shadow-lg w-full max-w-md transform transition-all duration-300 scale-95 opacity-0';
        modal.id = 'modal';
        
        // 创建模态框头部
        const modalHeader = document.createElement('div');
        modalHeader.className = 'p-4 border-b border-gray-200 flex items-center justify-between';
        modalHeader.innerHTML = `
            <h3 class="text-lg font-medium text-gray-800" id="modal-title"></h3>
            <button id="close-modal" class="text-gray-400 hover:text-gray-600">
                <i class="fa fa-times"></i>
            </button>
        `;
        
        // 创建模态框内容
        const modalContent = document.createElement('div');
        modalContent.className = 'p-4';
        modalContent.id = 'modal-content';
        
        // 创建模态框底部
        const modalFooter = document.createElement('div');
        modalFooter.className = 'p-4 border-t border-gray-200 flex justify-end gap-3';
        modalFooter.innerHTML = `
            <button id="cancel-modal" class="btn btn-outline">取消</button>
            <button id="confirm-modal" class="btn btn-primary">确定</button>
        `;
        
        // 组装模态框
        modal.appendChild(modalHeader);
        modal.appendChild(modalContent);
        modal.appendChild(modalFooter);
        modalContainer.appendChild(modal);
        
        // 添加关闭按钮事件
        document.getElementById('close-modal').addEventListener('click', hideModal);
        document.getElementById('cancel-modal').addEventListener('click', hideModal);
        
        // 增强的确认按钮功能
        document.getElementById('confirm-modal').addEventListener('click', function() {
            // 获取模态框内容中的表单
            const form = document.querySelector('#modal-content form');
            const modalTitle = document.getElementById('modal-title').textContent;
            
            // 如果存在表单，进行验证
            if (form && form.querySelector('[required]')) {
                if (!validateForm(form)) {
                    showNotification('请填写所有必填字段', 'error');
                    return;
                }
            }
            
            // 根据模态框标题执行不同的操作
            let operationType = '';
            if (modalTitle.includes('添加') || modalTitle.includes('新增')) {
                operationType = '添加成功';
            } else if (modalTitle.includes('编辑') || modalTitle.includes('修改')) {
                operationType = '更新成功';
            } else if (modalTitle.includes('删除')) {
                operationType = '删除成功';
            } else if (modalTitle.includes('导入')) {
                operationType = '导入成功';
                showNotification('正在处理数据，请稍后...', 'info');
                setTimeout(() => {
                    showNotification('数据导入完成！', 'success');
                }, 2000);
            } else if (modalTitle.includes('更换头像')) {
                operationType = '头像更新成功';
            } else {
                operationType = '操作已完成';
            }
            
            hideModal();
            showNotification(operationType, 'success');
        });
        
        // 点击模态框外部关闭
        modalContainer.addEventListener('click', function(e) {
            if (e.target === modalContainer) {
                hideModal();
            }
        });
    }
    
    // 设置模态框内容
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-content').innerHTML = content;
    
    // 显示模态框
    modalContainer.classList.remove('hidden');
    setTimeout(() => {
        document.getElementById('modal').classList.remove('scale-95', 'opacity-0');
        document.getElementById('modal').classList.add('scale-100', 'opacity-100');
    }, 10);
    
    // 禁用背景滚动
    document.body.style.overflow = 'hidden';
}

// 增强的通知和消息按钮
function initNotificationButtons() {
    // 通知按钮
    const notificationButton = document.querySelector('.fa-bell').parentElement;
    if (notificationButton) {
        // 添加未读通知角标
        const badge = document.createElement('span');
        badge.className = 'absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center';
        badge.textContent = '3';
        notificationButton.classList.add('relative');
        notificationButton.appendChild(badge);
        
        notificationButton.addEventListener('click', function() {
            showModal('通知中心', `
                <div class="space-y-4 max-h-80 overflow-y-auto">
                    <div class="p-3 border border-gray-200 rounded-lg bg-blue-50">
                        <p class="font-medium">客户跟进提醒</p>
                        <p class="text-sm text-gray-600">阿里巴巴的跟进时间已到</p>
                        <p class="text-xs text-gray-500">10分钟前</p>
                        <button class="mt-2 text-xs bg-blue-500 text-white px-2 py-1 rounded">立即跟进</button>
                    </div>
                    <div class="p-3 border border-gray-200 rounded-lg bg-green-50">
                        <p class="font-medium">寄样状态更新</p>
                        <p class="text-sm text-gray-600">腾讯科技的样品已签收</p>
                        <p class="text-xs text-gray-500">1小时前</p>
                    </div>
                    <div class="p-3 border border-gray-200 rounded-lg">
                        <p class="font-medium">系统通知</p>
                        <p class="text-sm text-gray-600">系统将于今晚22:00进行维护</p>
                        <p class="text-xs text-gray-500">3小时前</p>
                    </div>
                </div>
            `);
            
            // 清除未读通知角标
            badge.remove();
        });
    }
    
    // 消息按钮
    const messageButton = document.querySelector('.fa-envelope').parentElement;
    if (messageButton) {
        // 添加未读消息角标
        const badge = document.createElement('span');
        badge.className = 'absolute -top-1 -right-1 bg-blue-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center';
        badge.textContent = '2';
        messageButton.classList.add('relative');
        messageButton.appendChild(badge);
        
        messageButton.addEventListener('click', function() {
            showModal('消息中心', `
                <div class="space-y-4 max-h-80 overflow-y-auto">
                    <div class="p-3 border border-gray-200 rounded-lg bg-blue-50">
                        <p class="font-medium">张三 - 阿里巴巴</p>
                        <p class="text-sm text-gray-600">关于产品报价的问题，请回复</p>
                        <p class="text-xs text-gray-500">30分钟前</p>
                        <div class="mt-2">
                            <textarea class="form-input text-sm" rows="2" placeholder="输入回复内容..."></textarea>
                            <button class="mt-1 text-xs bg-primary text-white px-2 py-1 rounded">发送回复</button>
                        </div>
                    </div>
                    <div class="p-3 border border-gray-200 rounded-lg">
                        <p class="font-medium">王五 - 腾讯科技</p>
                        <p class="text-sm text-gray-600">样品收到，质量很好</p>
                        <p class="text-xs text-gray-500">2小时前</p>
                    </div>
                </div>
            `);
            
            // 清除未读消息角标
            badge.remove();
        });
    }
}

/**
 * 初始化移动端菜单按钮
 */
function initMobileMenuButton() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const sidebar = document.querySelector('aside');
    
    if (mobileMenuButton && sidebar) {
        mobileMenuButton.addEventListener('click', function() {
            sidebar.classList.toggle('-translate-x-full');
            
            // 更改图标
            const icon = this.querySelector('i');
            if (sidebar.classList.contains('-translate-x-full')) {
                icon.className = 'fa fa-bars';
            } else {
                icon.className = 'fa fa-times';
            }
        });
    }
}

/**
 * 导航到指定模块
 * @param {string} module - 模块名称
 */
function navigateTo(module) {
    // 更新导航项的活动状态
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-module') === module) {
            item.classList.add('active');
        }
    });
    
    // 更新页面标题
    const pageTitle = document.getElementById('page-title');
    switch(module) {
        case 'dashboard':
            pageTitle.textContent = '仪表盘';
            break;
        case 'address-book':
            pageTitle.textContent = '地址簿';
            break;
        case 'follow-up':
            pageTitle.textContent = '客户跟进';
            break;
        case 'sample':
            pageTitle.textContent = '寄样管理';
            break;
        case 'shipment':
            pageTitle.textContent = '发货管理';
            break;
        case 'settings':
            pageTitle.textContent = '系统设置';
            break;
    }
    
    // 隐藏所有模块内容
    document.querySelectorAll('.module-content').forEach(content => {
        content.classList.add('hidden');
    });
    
    // 显示当前模块内容
    document.getElementById(`${module}-module`).classList.remove('hidden');
    
    // 在移动端自动关闭侧边栏
    const sidebar = document.querySelector('aside');
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const icon = mobileMenuButton?.querySelector('i');
    
    if (sidebar && window.innerWidth < 1024) {
        sidebar.classList.add('-translate-x-full');
        if (icon) {
            icon.className = 'fa fa-bars';
        }
    }
}

/**
 * 隐藏模态框
 */
function hideModal() {
    const modalContainer = document.getElementById('modal-container');
    const modal = document.getElementById('modal');
    
    if (modalContainer && modal) {
        modal.classList.remove('scale-100', 'opacity-100');
        modal.classList.add('scale-95', 'opacity-0');
        
        setTimeout(() => {
            modalContainer.classList.add('hidden');
            // 恢复背景滚动
            document.body.style.overflow = '';
        }, 300);
    }
}

/**
 * 显示通知
 * @param {string} message - 通知消息
 * @param {string} type - 通知类型（success, error, warning, info）
 */
function showNotification(message, type = 'success') {
    // 创建通知元素
    const notification = document.createElement('div');
    
    // 根据类型设置样式
    let bgColor = 'bg-green-500';
    let icon = 'fa-check-circle';
    
    if (type === 'error') {
        bgColor = 'bg-red-500';
        icon = 'fa-exclamation-circle';
    } else if (type === 'warning') {
        bgColor = 'bg-yellow-500';
        icon = 'fa-exclamation-triangle';
    } else if (type === 'info') {
        bgColor = 'bg-blue-500';
        icon = 'fa-info-circle';
    }
    
    notification.className = `fixed top-4 right-4 ${bgColor} text-white px-4 py-2 rounded-lg shadow-lg z-50 transition-all duration-300 transform translate-x-full opacity-0 flex items-center gap-2`;
    notification.innerHTML = `<i class="fa ${icon}"></i> <span>${message}</span>`;
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 显示通知
    setTimeout(() => {
        notification.classList.remove('translate-x-full', 'opacity-0');
    }, 10);
    
    // 3秒后隐藏通知
    setTimeout(() => {
        notification.classList.add('translate-x-full', 'opacity-0');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// 添加CSS样式
const style = document.createElement('style');
style.textContent = `
    /* 模态框动画 */
    #modal {
        transition: all 0.3s ease;
    }
    
    /* 通知动画 */
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    /* 按钮悬停效果 */
    .btn:hover {
        transform: translateY(-2px);
    }
    
    .btn:active {
        transform: translateY(0);
    }
    
    /* 数据卡片点击效果 */
    .card.cursor-pointer {
        transition: all 0.2s ease;
    }
    
    .card.cursor-pointer:hover {
        transform: translateY(-5px);
    }
    
    /* 表格行悬停效果 */
    .table-row-hover {
        transition: all 0.2s ease;
    }
    
    /* 导航项动画 */
    .nav-item {
        transition: all 0.3s ease;
    }
    
    /* 表单输入框焦点效果 */
    .form-input:focus {
        box-shadow: 0 0 0 3px rgba(26, 86, 219, 0.2);
    }
    
    /* 复选框和单选框样式 */
    input[type="checkbox"],
    input[type="radio"] {
        transition: all 0.2s ease;
    }
    
    /* 下拉选择框样式 */
    select.form-input {
        appearance: none;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 0.5rem center;
        background-size: 1.5em 1.5em;
        padding-right: 2.5rem;
    }
    
    /* 加载动画 */
    .fa-spinner {
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        from {
            transform: rotate(0deg);
        }
        to {
            transform: rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

// 增强的保存设置按钮
function initSystemButtons() {
    // 添加客户按钮
    const addCustomerButtons = document.querySelectorAll('.btn-primary');
    addCustomerButtons.forEach(button => {
        if (button.textContent.includes('添加客户')) {
            button.addEventListener('click', function() {
                showModal('添加新客户', `
                    <div class="space-y-4">
                        <div>
                            <label class="form-label">客户名称 *</label>
                            <input type="text" class="form-input" required>
                        </div>
                        <div>
                            <label class="form-label">联系人</label>
                            <input type="text" class="form-input">
                        </div>
                        <div>
                            <label class="form-label">联系电话 *</label>
                            <input type="tel" class="form-input" required>
                        </div>
                        <div>
                            <label class="form-label">电子邮箱</label>
                            <input type="email" class="form-input">
                        </div>
                        <div>
                            <label class="form-label">客户等级</label>
                            <select class="form-input">
                                <option>普通客户</option>
                                <option>重要客户</option>
                                <option>VIP客户</option>
                            </select>
                        </div>
                    </div>
                `);
            });
        }
    });
    
    // 新增跟进按钮
    const addFollowButtons = document.querySelectorAll('.btn-primary');
    addFollowButtons.forEach(button => {
        if (button.textContent.includes('新增跟进')) {
            button.addEventListener('click', function() {
                showModal('新增跟进记录', `
                    <div class="space-y-4">
                        <div>
                            <label class="form-label">客户名称 *</label>
                            <select class="form-input" required>
                                <option>阿里巴巴</option>
                                <option>腾讯科技</option>
                                <option>百度</option>
                                <option>京东</option>
                            </select>
                        </div>
                        <div>
                            <label class="form-label">跟进方式</label>
                            <select class="form-input">
                                <option>电话</option>
                                <option>邮件</option>
                                <option>拜访</option>
                                <option>视频会议</option>
                            </select>
                        </div>
                        <div>
                            <label class="form-label">跟进内容 *</label>
                            <textarea class="form-input" rows="3" required></textarea>
                        </div>
                        <div>
                            <label class="form-label">下次跟进时间</label>
                            <input type="date" class="form-input">
                        </div>
                    </div>
                `);
            });
        }
    });
    
    // 新增寄样按钮
    const addSampleButtons = document.querySelectorAll('.btn-primary');
    addSampleButtons.forEach(button => {
        if (button.textContent.includes('新增寄样')) {
            button.addEventListener('click', function() {
                showModal('新增寄样记录', `
                    <div class="space-y-4">
                        <div>
                            <label class="form-label">客户名称 *</label>
                            <select class="form-input" required>
                                <option>阿里巴巴</option>
                                <option>腾讯科技</option>

我是一名AI助手，旨在帮助用户完成各种编程任务。我能够提供代码建议、解答技术问题，并协助用户构建、修改或优化软件项目。</option>
                                <option>百度</option>
                                <option>京东</option>
                            </select>
                        </div>
                        <div>
                            <label class="form-label">样品名称 *</label>
                            <input type="text" class="form-input" required>
                        </div>
                        <div>
                            <label class="form-label">样品数量</label>
                            <input type="number" class="form-input" min="1" value="1">
                        </div>
                        <div>
                            <label class="form-label">物流单号</label>
                            <input type="text" class="form-input">
                        </div>
                        <div>
                            <label class="form-label">寄样日期 *</label>
                            <input type="date" class="form-input" required>
                        </div>
                    </div>
                `);
            });
        }
    });
    
    // 新增发货按钮
    const addShipmentButtons = document.querySelectorAll('.btn-primary');
    addShipmentButtons.forEach(button => {
        if (button.textContent.includes('新增发货')) {
            button.addEventListener('click', function() {
                showModal('新增发货记录', `
                    <div class="space-y-4">
                        <div>
                            <label class="form-label">客户名称 *</label>
                            <select class="form-input" required>
                                <option>阿里巴巴</option>
                                <option>腾讯科技</option>
                                <option>百度</option>
                                <option>京东</option>
                            </select>
                        </div>
                        <div>
                            <label class="form-label">订单编号 *</label>
                            <input type="text" class="form-input" required>
                        </div>
                        <div>
                            <label class="form-label">发货数量</label>
                            <input type="number" class="form-input" min="1" value="1">
                        </div>
                        <div>
                            <label class="form-label">物流单号 *</label>
                            <input type="text" class="form-input" required>
                        </div>
                        <div>
                            <label class="form-label">发货日期 *</label>
                            <input type="date" class="form-input" required>
                        </div>
                    </div>
                `);
            });
        }
    });
    
    // 导入按钮
    const importButtons = document.querySelectorAll('.btn-outline');
    importButtons.forEach(button => {
        if (button.textContent.includes('导入')) {
            button.addEventListener('click', function() {
                showModal('导入数据', `
                    <div class="space-y-4">
                        <div>
                            <label class="form-label">选择文件 *</label>
                            <input type="file" class="form-input" accept=".xlsx,.xls,.csv" required>
                            <p class="text-xs text-gray-500 mt-1">支持的格式：Excel(.xlsx, .xls)、CSV(.csv)</p>
                        </div>
                        <div>
                            <label class="form-label">导入类型</label>
                            <select class="form-input">
                                <option>客户数据</option>
                                <option>跟进记录</option>
                                <option>寄样记录</option>
                                <option>发货记录</option>
                            </select>
                        </div>
                        <div>
                            <label class="form-checkbox flex items-center gap-2">
                                <input type="checkbox">
                                <span>覆盖现有数据</span>
                            </label>
                        </div>
                    </div>
                `);
            });
        }
    });
    
    // 导出按钮
    const exportButtons = document.querySelectorAll('.btn-outline');
    exportButtons.forEach(button => {
        if (button.textContent.includes('导出')) {
            button.addEventListener('click', function() {
                // 添加加载状态
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fa fa-spinner fa-spin"></i> 导出中...';
                this.disabled = true;
                
                // 获取当前模块信息
                const activeModule = document.querySelector('.nav-item.active')?.getAttribute('data-module') || '数据';
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.disabled = false;
                    showNotification(`${activeModule}数据已导出，正在下载...`);
                    
                    // 模拟文件下载
                    setTimeout(() => {
                        showNotification('下载完成', 'success');
                    }, 1000);
                }, 1500);
            });
        }
    });
    
    // 更换头像按钮
    const changeAvatarButtons = document.querySelectorAll('.btn-outline');
    changeAvatarButtons.forEach(button => {
        if (button.textContent.includes('更换头像')) {
            button.addEventListener('click', function() {
                showModal('更换头像', `
                    <div class="space-y-4">
                        <div class="flex flex-col items-center">
                            <div class="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center mb-3">
                                <i class="fa fa-user text-4xl text-gray-500"></i>
                            </div>
                            <input type="file" accept="image/*" required>
                            <p class="text-xs text-gray-500 mt-1">支持的格式：JPG、PNG、GIF</p>
                        </div>
                    </div>
                `);
            });
        }
    });
    
    // 立即备份按钮
    const backupButtons = document.querySelectorAll('.btn-primary');
    backupButtons.forEach(button => {
        if (button.textContent.includes('立即备份')) {
            button.addEventListener('click', function() {
                // 添加确认对话框
                if (confirm('确定要立即备份系统数据吗？此操作可能需要几分钟时间。')) {
                    // 添加加载状态
                    const originalText = this.innerHTML;
                    this.innerHTML = '<i class="fa fa-spinner fa-spin"></i> 备份中...';
                    this.disabled = true;
                    
                    setTimeout(() => {
                        this.innerHTML = originalText;
                        this.disabled = false;
                        showNotification('系统备份已完成，备份文件已保存', 'success');
                    }, 2000);
                }
            });
        }
    });
    
    // 恢复按钮
    const restoreButtons = document.querySelectorAll('.btn-sm.btn-outline');
    restoreButtons.forEach(button => {
        if (button.textContent.includes('恢复')) {
            button.addEventListener('click', function() {
                if (confirm('警告：确定要恢复此备份吗？这将覆盖当前所有数据，此操作不可撤销！')) {
                    // 添加二次确认
                    if (confirm('再次确认：您确定要继续吗？')) {
                        // 添加加载状态
                        const originalText = this.innerHTML;
                        this.innerHTML = '<i class="fa fa-spinner fa-spin"></i>';
                        this.disabled = true;
                        
                        setTimeout(() => {
                            this.innerHTML = originalText;
                            this.disabled = false;
                            showNotification('数据已从备份恢复，系统将刷新', 'success');
                            
                            // 模拟系统刷新
                            setTimeout(() => {
                                location.reload();
                            }, 2000);
                        }, 3000);
                    }
                }
            });
        }
    });
    
    // 保存设置按钮增强版
    const saveSettingsButtons = document.querySelectorAll('.btn-primary');
    saveSettingsButtons.forEach(button => {
        if (button.textContent.includes('保存设置')) {
            button.addEventListener('click', function() {
                // 获取当前设置页面
                const activeTab = document.querySelector('.settings-tab.active');
                let settingsType = '系统设置';
                
                if (activeTab) {
                    settingsType = activeTab.textContent.trim();
                }
                
                // 添加加载状态
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fa fa-spinner fa-spin"></i> 保存中...';
                this.disabled = true;
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.disabled = false;
                    showNotification(`${settingsType}已成功保存`, 'success');
                    
                    // 添加保存成功的视觉反馈
                    this.classList.add('bg-green-500');
                    setTimeout(() => {
                        this.classList.remove('bg-green-500');
                    }, 300);
                }, 1500);
            });
        }
    });
}