// script.js: 五子棋游戏逻辑

const BOARD_SIZE = 15; // 棋盘大小
const gameBoard = document.getElementById('game-board'); // 获取游戏棋盘元素
let board = []; // 存储棋盘状态的二维数组
let currentPlayer = 1; // 当前玩家：1代表黑棋，2代表白棋
let gameOver = false; // 游戏是否结束

// 初始化棋盘
function initializeBoard() {
    // 清空现有棋盘内容
    gameBoard.innerHTML = '';
    // 初始化 board 数组，所有位置设为 0（空）
    for (let i = 0; i < BOARD_SIZE; i++) {
        board[i] = [];
        for (let j = 0; j < BOARD_SIZE; j++) {
            board[i][j] = 0; // 0: 空，1: 黑棋，2: 白棋

            // 创建棋盘单元格元素
            const cell = document.createElement('div');
            cell.classList.add('cell'); // 添加 cell 类名
            cell.dataset.row = i; // 存储行号
            cell.dataset.col = j; // 存储列号
            cell.addEventListener('click', handleCellClick); // 添加点击事件监听器
            gameBoard.appendChild(cell); // 将单元格添加到棋盘中
        }
    }
    currentPlayer = 1; // 游戏开始时黑棋先手
    gameOver = false; // 游戏未结束
    console.log('棋盘已初始化。');
}

// 处理单元格点击事件
function handleCellClick(event) {
    if (gameOver) return; // 如果游戏结束，则不允许落子

    const row = parseInt(event.target.dataset.row); // 获取点击的行号
    const col = parseInt(event.target.dataset.col); // 获取点击的列号

    // 如果该位置已经有棋子，则不允许落子
    if (board[row][col] !== 0) {
        console.log('此处已有棋子，请选择其他位置。');
        return;
    }

    // 更新棋盘状态
    board[row][col] = currentPlayer;

    // 在页面上显示棋子
    const stone = document.createElement('div');
    stone.classList.add('stone');
    if (currentPlayer === 1) {
        stone.classList.add('black'); // 黑棋
    } else {
        stone.classList.add('white'); // 白棋
    }
    event.target.appendChild(stone);

    // 检查是否胜利
    if (checkWin(row, col)) {
        gameOver = true;
        alert(`玩家 ${currentPlayer === 1 ? '黑棋' : '白棋'} 获胜！`);
        console.log(`玩家 ${currentPlayer === 1 ? '黑棋' : '白棋'} 获胜！`);
        return;
    }

    // 切换玩家
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    console.log(`当前玩家：${currentPlayer === 1 ? '黑棋' : '白棋'}`);
}

// 检查是否获胜
function checkWin(row, col) {
    const player = board[row][col]; // 当前落子玩家

    // 检查水平方向
    if (countConsecutive(row, col, 0, 1) + countConsecutive(row, col, 0, -1) >= 5) return true;
    // 检查垂直方向
    if (countConsecutive(row, col, 1, 0) + countConsecutive(row, col, -1, 0) >= 5) return true;
    // 检查主对角线 (左上-右下)
    if (countConsecutive(row, col, 1, 1) + countConsecutive(row, col, -1, -1) >= 5) return true;
    // 检查副对角线 (右上-左下)
    if (countConsecutive(row, col, 1, -1) + countConsecutive(row, col, -1, 1) >= 5) return true;

    return false;
}

// 计算某个方向上的连续棋子数量
function countConsecutive(row, col, rowDir, colDir) {
    const player = board[row][col];
    let count = 0;
    for (let i = 0; i < 5; i++) {
        const r = row + i * rowDir;
        const c = col + i * colDir;
        if (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && board[r][c] === player) {
            count++;
        } else {
            break;
        }
    }
    return count;
}

// 页面加载完成后初始化棋盘
document.addEventListener('DOMContentLoaded', initializeBoard);
