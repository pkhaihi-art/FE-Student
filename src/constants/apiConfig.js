import { apiUrl, apiUrlTenant, AppConstants } from '.';

const baseHeader = {
    'Content-Type': 'application/json',
};

const multipartFormHeader = {
    'Content-Type': 'multipart/form-data',
};

const apiConfig = {
    file: {
        upload: {
            baseURL: `${AppConstants.mediaRootUrl}v1/file/upload`,
            method: 'POST',
            headers: multipartFormHeader,
        },
    },
    account: {
        loginBasic: {
            baseURL: `${apiUrl}api/token`,
            method: 'POST',
            headers: baseHeader,
        },
        login: {
            baseURL: `${apiUrl}v1/account/login`,
            method: 'POST',
            headers: baseHeader,
        },
        logout: {
            baseURL: `${apiUrl}v1/account/logout`,
            method: 'GET',
            headers: baseHeader,
        },
        verifyCredential: {
            baseURL: `${apiUrl}v1/account/verify-credential`,
            method: 'POST',
            headers: baseHeader,
        },
        verifyOtp: {
            baseURL: `${apiUrl}v1/account/verify-otp`,
            method: 'POST',
            headers: baseHeader,
        },
        getProfile: {
            baseURL: `${apiUrl}v1/account/profile`,
            method: 'GET',
            headers: baseHeader,
        },
        register: {
            baseURL: `${apiUrl}v1/customer/register`,
            method: 'POST',
            headers: baseHeader,
        },
        createAdmin: {
            baseURL: `${apiUrl}v1/account/create_admin`,
            method: 'POST',
            headers: baseHeader,
        },
        updateAdmin: {
            baseURL: `${apiUrl}v1/account/update_admin`,
            method: 'PUT',
            headers: baseHeader,
        },
        updateProfileAdmin: {
            baseURL: `${apiUrl}v1/account/update_profile_admin`,
            method: 'PUT',
            headers: baseHeader,
        },
        delete: {
            baseURL: `${apiUrl}v1/account/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
        },
        getById: {
            baseURL: `${apiUrl}v1/account/get/:id`,
            method: 'GET',
            headers: baseHeader,
        },
        requestForgetPassword: {
            baseURL: `${apiUrl}v1/account/request_forget_password`,
            method: 'POST',
            headers: baseHeader,
        },
        forgetPassword: {
            baseURL: `${apiUrl}v1/account/forget_password`,
            method: 'POST',
            headers: baseHeader,
        },
        resendVerify: {
            baseURL: `${apiUrl}v1/account/resend-verify`,
            method: 'POST',
            headers: baseHeader,
        },
    },
    educator: {
        signup: {
            baseURL: `${apiUrl}v1/educator/signup`,
            method: 'POST',
            headers: baseHeader,
        },
        verify: {
            baseURL: `${apiUrl}v1/educator/verify`,
            method: 'POST',
            headers: baseHeader,
        },
        approve: {
            baseURL: `${apiUrl}v1/educator/approve`,
            method: 'PUT',
            headers: baseHeader,
        },
        reject: {
            baseURL: `${apiUrl}v1/educator/reject`,
            method: 'PUT',
            headers: baseHeader,
        },
        getList: {
            baseURL: `${apiUrl}v1/educator/list`,
            method: 'GET',
            headers: baseHeader,
        },
        autoComplete: {
            baseURL: `${apiUrl}v1/educator/auto-complete`,
            method: 'GET',
            headers: baseHeader,
        },
        getById: {
            baseURL: `${apiUrl}v1/educator/get/:id`,
            method: 'GET',
            headers: baseHeader,
        },
        getProfile: {
            baseURL: `${apiUrl}v1/educator/profile`,
            method: 'GET',
            headers: baseHeader,
        },
        update: {
            baseURL: `${apiUrl}v1/educator/update`,
            method: 'PUT',
            headers: baseHeader,
        },
        clientUpdate: {
            baseURL: `${apiUrl}v1/educator/client_update`,
            method: 'PUT',
            headers: baseHeader,
        },
        delete: {
            baseURL: `${apiUrl}v1/educator/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
        },
    },
    student: {
        signup: {
            baseURL: `${apiUrl}v1/student/signup`,
            method: 'POST',
            headers: baseHeader,
        },
        verify: {
            baseURL: `${apiUrl}v1/student/verify`,
            method: 'POST',
            headers: baseHeader,
        },
        getList: {
            baseURL: `${apiUrl}v1/student/list`,
            method: 'GET',
            headers: baseHeader,
        },
        autoComplete: {
            baseURL: `${apiUrl}v1/student/auto-complete`,
            method: 'GET',
            headers: baseHeader,
        },
        getById: {
            baseURL: `${apiUrl}v1/student/get/:id`,
            method: 'GET',
            headers: baseHeader,
        },
        getProfile: {
            baseURL: `${apiUrl}v1/student/profile`,
            method: 'GET',
            headers: baseHeader,
        },
        update: {
            baseURL: `${apiUrl}v1/student/update`,
            method: 'PUT',
            headers: baseHeader,
        },
        clientUpdate: {
            baseURL: `${apiUrl}v1/student/client_update`,
            method: 'PUT',
            headers: baseHeader,
        },
        delete: {
            baseURL: `${apiUrl}v1/student/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
        },
    },
    group: {
        create: {
            baseURL: `${apiUrl}v1/group/create`,
            method: 'POST',
            headers: baseHeader,
        },
        update: {
            baseURL: `${apiUrl}v1/group/update`,
            method: 'PUT',
            headers: baseHeader,
        },
        getList: {
            baseURL: `${apiUrl}v1/group/list`,
            method: 'GET',
            headers: baseHeader,
        },
        getById: {
            baseURL: `${apiUrl}v1/group/get/:id`,
            method: 'GET',
            headers: baseHeader,
        },
    },
    permission: {
        create: {
            baseURL: `${apiUrl}v1/permission/create`,
            method: 'POST',
            headers: baseHeader,
        },
        getList: {
            baseURL: `${apiUrl}v1/permission/list`,
            method: 'GET',
            headers: baseHeader,
        },
    },
    specialization: {
        create: {
            baseURL: `${apiUrl}v1/specialization/create`,
            method: 'POST',
            headers: baseHeader,
        },
        update: {
            baseURL: `${apiUrl}v1/specialization/update`,
            method: 'PUT',
            headers: baseHeader,
        },
        delete: {
            baseURL: `${apiUrl}v1/specialization/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
        },
        getList: {
            baseURL: `${apiUrl}v1/specialization/list`,
            method: 'GET',
            headers: baseHeader,
        },
        autoComplete: {
            baseURL: `${apiUrl}v1/specialization/auto-complete`,
            method: 'GET',
            headers: baseHeader,
        },
    },
    simulation: {
        create: {
            baseURL: `${apiUrl}v1/simulation/create`,
            method: 'POST',
            headers: baseHeader,
        },
        update: {
            baseURL: `${apiUrl}v1/simulation/update`,
            method: 'PUT',
            headers: baseHeader,
        },
        approve: {
            baseURL: `${apiUrl}v1/simulation/approve`,
            method: 'PUT',
            headers: baseHeader,
        },
        reject: {
            baseURL: `${apiUrl}v1/simulation/reject`,
            method: 'PUT',
            headers: baseHeader,
        },
        approveDelete: {
            baseURL: `${apiUrl}v1/simulation/approve-delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
        },
        rejectDelete: {
            baseURL: `${apiUrl}v1/simulation/reject-delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
        },
        educatorRequestDelete: {
            baseURL: `${apiUrl}v1/simulation/educator-request-delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
        },
        getList: {
            baseURL: `${apiUrl}v1/simulation/list`,
            method: 'GET',
            headers: baseHeader,
        },
        educatorList: {
            baseURL: `${apiUrl}v1/simulation/educator-list`,
            method: 'GET',
            headers: baseHeader,
        },
        studentList: {
            baseURL: `${apiUrl}v1/simulation/student-list`,
            method: 'GET',
            headers: baseHeader,
        },
        getById: {
            baseURL: `${apiUrl}v1/simulation/get/:id`,
            method: 'GET',
            headers: baseHeader,
        },
        educatorGet: {
            baseURL: `${apiUrl}v1/simulation/educator-get/:id`,
            method: 'GET',
            headers: baseHeader,
        },
        studentGet: {
            baseURL: `${apiUrl}v1/simulation/student-get/:id`,
            method: 'GET',
            headers: baseHeader,
        },
    },
    task: {
        create: {
            baseURL: `${apiUrl}v1/task/create`,
            method: 'POST',
            headers: baseHeader,
        },
        update: {
            baseURL: `${apiUrl}v1/task/update`,
            method: 'PUT',
            headers: baseHeader,
        },
        delete: {
            baseURL: `${apiUrl}v1/task/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
        },
        getList: {
            baseURL: `${apiUrl}v1/task/list`,
            method: 'GET',
            headers: baseHeader,
        },
        educatorList: {
            baseURL: `${apiUrl}v1/task/educator-list`,
            method: 'GET',
            headers: baseHeader,
        },
        studentList: {
            baseURL: `${apiUrl}v1/task/student-list`,
            method: 'GET',
            headers: baseHeader,
        },
        getById: {
            baseURL: `${apiUrl}v1/task/get/:id`,
            method: 'GET',
            headers: baseHeader,
        },
        educatorGet: {
            baseURL: `${apiUrl}v1/task/educator-get/:id`,
            method: 'GET',
            headers: baseHeader,
        },
        studentGet: {
            baseURL: `${apiUrl}v1/task/student-get/:id`,
            method: 'GET',
            headers: baseHeader,
        },
    },
    taskQuestion: {
        create: {
            baseURL: `${apiUrl}v1/task-question/create`,
            method: 'POST',
            headers: baseHeader,
        },
        update: {
            baseURL: `${apiUrl}v1/task-question/update`,
            method: 'PUT',
            headers: baseHeader,
        },
        delete: {
            baseURL: `${apiUrl}v1/task-question/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
        },
        getList: {
            baseURL: `${apiUrl}v1/task-question/list`,
            method: 'GET',
            headers: baseHeader,
        },
        educatorList: {
            baseURL: `${apiUrl}v1/task-question/educator-list`,
            method: 'GET',
            headers: baseHeader,
        },
        studentList: {
            baseURL: `${apiUrl}v1/task-question/student-list`,
            method: 'GET',
            headers: baseHeader,
        },
    },
    taskQuestionProgress: {
        create: {
            baseURL: `${apiUrl}v1/task-question-progress/create`,
            method: 'POST',
            headers: baseHeader,
        },
        delete: {
            baseURL: `${apiUrl}v1/task-question-progress/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
        },
        studentList: {
            baseURL: `${apiUrl}v1/task-question-progress/student-list`,
            method: 'GET',
            headers: baseHeader,
        },
    },
    subtaskProgress: {
        complete: {
            baseURL: `${apiUrl}v1/subtask-progress/complete`,
            method: 'PUT',
            headers: baseHeader,
        },
        restart: {
            baseURL: `${apiUrl}v1/subtask-progress/restart`,
            method: 'PUT',
            headers: baseHeader,
        },
        studentGet: {
            baseURL: `${apiUrl}v1/subtask-progress/student-get/:taskId`,
            method: 'GET',
            headers: baseHeader,
        },
    },
    user: {
        register: {
            baseURL: `${apiUrl}v1/user/register`,
            method: 'POST',
            headers: baseHeader,
        },
        getProfile: {
            baseURL: `${apiUrl}v1/user/profile`,
            method: 'GET',
            headers: baseHeader,
            isRequiredTenantId: false,
        },
        updateProfile: {
            baseURL: `${apiUrl}v1/user/update-profile`,
            method: 'PUT',
            headers: baseHeader,
            isRequiredTenantId: false,
        },
    },
};

export default apiConfig;
