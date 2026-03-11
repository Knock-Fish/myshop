<template>
    <section class="search">
        <el-row :gutter="10">
            <el-col :span=9>
                <el-input v-model="keyword" type="Name" :placeholder="props.placeholder" />
            </el-col>
            <el-col :span=5>
                <el-button @click="onReset">重置</el-button>
                <el-button type="primary" @click="onSearch">查询</el-button>
            </el-col>
            <el-col :span=7>
                <el-button type="success" @click="exportToExcel">导出Excel</el-button>
                <el-button type="warning" @click="exportToPDF">导出PDF</el-button>
            </el-col>
        </el-row>
    </section>
</template>

<script setup>
import * as XLSX from 'xlsx'
import { saveAs } from 'file-saver'
import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'

const keyword = defineModel({ required: true })
const props = defineProps({
    placeholder: {
        type: String,
        default: "请输出内容"
    },
    tableData: {
        type: Array,
        default: []
    },
    // 表头配置（如果需要自定义PDF表头）
    tableColumns: {
        type: Array,
        default: () => []
    },
    onReset: {
        type: Function,
        default: () => { }
    },
    onSearch: {
        type: Function,
        default: () => { }
    }
})

// 导出Excel（保持原有功能）
const exportToExcel = () => {
    const wb = XLSX.utils.book_new()
    const ws = XLSX.utils.json_to_sheet(props.tableData)
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1')
    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' })
    saveAs(new Blob([wbout], { type: 'application/octet-stream' }), '表格数据.xlsx')
}

// 导出PDF功能
const exportToPDF = () => {
    if (!props.tableData || props.tableData.length === 0) {
        ElMessage.warning('无数据可导出')
        return
    }

    // 创建PDF文档
    const doc = new jsPDF({
        orientation: 'landscape', // 横向布局（适合宽表格）
        unit: 'mm',
        format: 'a4'
    })

    // 提取表头（如果未提供columns配置，则使用第一条数据的键作为表头）
    const headers = props.tableColumns.length > 0 
        ? props.tableColumns.map(col => col.label) 
        : Object.keys(props.tableData[0])

    // 提取数据
    const data = props.tableData.map(row => {
        return props.tableColumns.length > 0
            ? props.tableColumns.map(col => row[col.prop])
            : Object.values(row)
    })

    // 添加表格到PDF
    autoTable(doc, {
        head: [headers],
        body: data,
        styles: { 
            fontSize: 8,
            cellPadding: 1.5
        },
        headStyles: {
            fillColor: [41, 128, 185],
            textColor: 255,
            fontSize: 10
        },
        alternateRowStyles: {
            fillColor: [240, 240, 240]
        },
        margin: { top: 15 }
    })

    // 保存PDF
    doc.save('表格数据.pdf')
}
</script>

<style lang="scss" scoped>
.search {
    box-sizing: border-box;
    padding: 15px 20px;
    width: 100%;
    background-color: #fff;
    border: 1px solid #d9d9d9;
    border-radius: 10px;
}
</style>