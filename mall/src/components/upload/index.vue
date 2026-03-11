<template>
    <div class="upload-container">
        <el-upload
            class="image-uploader"
            auto-upload="false"
            name="image"
            :show-file-list="false"
            :action="props.action"
            :headers="headers"
            :show-image-list="false"
            :on-success="onSuccess"
            :on-change="handleChange"
        >
            <div
                v-if="!image"
                class="upload-placeholder"
            >
                <el-icon class="upload-icon">
                    <Plus />
                </el-icon>
            </div>
            <img
                v-else
                :src="image"
                class="image"
            />
            <template #tip>
                <div class="upload-tip">
                    建议尺寸 1:1，jpg/png 格式
                </div>
            </template>
        </el-upload>
    </div>
</template>

<script setup lang='ts'>
import { ref } from "vue"
import { ElMessage } from "element-plus"
const image = defineModel({ required: true }) // 封面图片内容
const props = defineProps({
    action: {
        type: String,
        default: ''
    },
    accessToken:{
        type:String,
        default: ''
    }
})

const headers = ref({
    'Authorization': `Bearer ${props.accessToken}`,
});
const onSuccess = (response) => {
    image.value = response.data.url
    ElMessage.success(`图片上传成功`)
}
</script>

<style lang="scss" scoped>
.upload-container {
    .image-uploader {
        .upload-placeholder {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            width: 80px;
            height: 80px;
            border: 1px dashed #d9d9d9;
            border-radius: 6px;

            .upload-icon {
                font-size: 16px;
                color: #8c939d;
            }
        }

        .image {
            display: block;
            object-fit: contain;
            width: 80px;
            height: 80px;
        }
    }

    .el-upload-tip {
        margin-top: 8px;
        font-size: 12px;
        color: #666;
    }
}
</style>