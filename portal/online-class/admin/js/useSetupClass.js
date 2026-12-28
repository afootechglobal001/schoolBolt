/// Set Exam Search Filter ////
function _filtersCbtExam(value) {
  $("#fetchAssignedSubjectContent .toggle-card").each(function () {
    var text = $(this).text();
    text.toLowerCase().indexOf(value.toLowerCase()) > -1
      ? $(this).show()
      : $(this).hide();
  });
}

//// Fetch all Assigned Subject Weeks Data ////
function _fetchAssignedSubjectWeeksData() {
    try {
        // Dummy response for now
        const response = {
			data: [
				{
					departmentId: "DEPARTMENT001",
					classId: "CLASS001",
					subjectId: "SUBJECT001",

					departmentData: {
						departmentId: "DEPARTMENT001",
						departmentName: "JUNIOR"
					},

					classData: {
						classId: "CLASS001",
						className: "JS 1"
					},

					subjectData: {
						subjectId: "SUBJECT001",
						subjectName: "COMPUTER STUDIES"
					},

					weeks: [
						{ weekId: 1, weekName: "WEEK 1" },
						{ weekId: 2, weekName: "WEEK 2" },
						{ weekId: 3, weekName: "WEEK 3" },
						{ weekId: 4, weekName: "WEEK 4" },
						{ weekId: 5, weekName: "WEEK 5" },
						{ weekId: 6, weekName: "WEEK 6" },
						{ weekId: 7, weekName: "WEEK 7" },
						{ weekId: 8, weekName: "WEEK 8" },
						{ weekId: 9, weekName: "WEEK 9" },
						{ weekId: 10, weekName: "WEEK 10" },
						{ weekId: 11, weekName: "WEEK 11" },
						{ weekId: 12, weekName: "WEEK 12" }
					]
				},
				{
					departmentId: "DEPARTMENT001",
					classId: "CLASS001",
					subjectId: "SUBJECT002",

					departmentData: {
						departmentId: "DEPARTMENT001",
						departmentName: "JUNIOR"
					},

					classData: {
						classId: "CLASS001",
						className: "JS 1"
					},

					subjectData: {
						subjectId: "SUBJECT002",
						subjectName: "ENGLISH LANGUAGE"
					},

					weeks: [
						{ weekId: 1, weekName: "WEEK 1" },
						{ weekId: 2, weekName: "WEEK 2" },
						{ weekId: 3, weekName: "WEEK 3" },
						{ weekId: 4, weekName: "WEEK 4" },
						{ weekId: 5, weekName: "WEEK 5" },
						{ weekId: 6, weekName: "WEEK 6" },
						{ weekId: 7, weekName: "WEEK 7" },
						{ weekId: 8, weekName: "WEEK 8" },
						{ weekId: 9, weekName: "WEEK 9" },
						{ weekId: 10, weekName: "WEEK 10" },
						{ weekId: 11, weekName: "WEEK 11" },
						{ weekId: 12, weekName: "WEEK 12" }
					]
				}
			]
		};

        _initFetchAllAssignedSubjectData(response);

        sessionStorage.setItem(
            "getClassesSubjectResultForEachCbtData",
            JSON.stringify(response)
        );

        /*
        // Actual endpoint when backend is ready
        _callFetchEndPoints({
            url: `admin/set-exam/fetch-teachers-subject-for-each-cbt`,
            accessKey: true,
        })
        .then((response) => {
            _initFetchAllAssignedSubjectData(response);

            sessionStorage.setItem(
                "getClassesSubjectResultForEachCbtData",
                JSON.stringify(response)
            );
        })
        .catch((error) => {
            _staffValidationCheck(error.response);
            console.error("Error:", error);

            if (error.status == 0) {
                _showEmptyState({
                    container: "fetchAssignedSubjectContent",
                    message: "Check your internet connection and try again",
                });

                _callAjaxError(
                    () => _fetchAssignedSubjectWeeksData(),
                    error.message
                );
            } else {
                _showEmptyState({
                    container: "fetchAssignedSubjectContent",
                    message: error.message,
                });
            }
        });
        */

    } catch (error) {
        console.error("Error:", error);
        _callCatchError(() => _fetchAssignedSubjectWeeksData());
    }
}


/// Render All Assigned Subject Data ///
function _initFetchAllAssignedSubjectData(response) {
    const data = response?.data || [];
    const content = data?.length > 0 ? data.map((item, start) => {
        const viewId = `view${item?.subjectData?.subjectId}`;

        const subjectName = item?.subjectData?.subjectName;
        const subjectId = item?.subjectData?.subjectId;

        const departmentName = item?.departmentData?.departmentName;
        const departmentId = item?.departmentData?.departmentId;

        const className = item?.classData?.className;
        const classId = item?.classData?.classId;

        const weeks = item?.weeks || [];
        const weekContent = weeks.length > 0 ? weeks.map((weekItem) => {

            return `
                <div class="toggle-list">
                    <div class="title">
                        <h4>
                            ${weekItem?.weekName}
                        </h4>
						<div class="count">Videos: <span>10</span></div>
                    </div>

                    <div class="btn-container">
                        <button
                            class="btn"
                            title="MANAGE TOPIC"
                            onclick="event.stopPropagation(); _getActivePage({page:'videoPage', divid:'setupClassPage'});">

                            <i class="bi bi-play-btn"></i> MANAGE TOPIC
                        </button>
                    </div>
                </div>
            `;

        }).join("")
        : `
            <div class="empty-state-div">
                <div class="icon">
                    <img
                        src="${websiteUrl}/all-images/images/no-record.png"
                        alt="Warning" />
                </div>
                <p>No weeks available for this subject.</p>
            </div>
        `;

        return `
            <div
                class="toggle-card"
                onclick="_chevronCollapse('${viewId}')">

                <div class="title-content">
                    <div class="number">
                        ${start + 1}
                    </div>

                    <div class="content-div">
                        <div class="left-content">
                            <div class="text-div">
                                <h2>
                                    ${departmentName} ${className} - (${subjectName})
                                </h2>
                            </div>
                        </div>

                        <div class="nav-wrapper">
                            <div
                                class="nav-cont toggle-nav"
                                id="${viewId}num">

                                <i class="bi bi-chevron-down"></i>
                            </div>
                        </div>
                    </div>
                </div>

                <div
                    class="open-toggle"
                    id="${viewId}answer"
                    style="display: none;">

                    <div class="toggle-list-wrapper">
                        ${weekContent}
                    </div>
                </div>
            </div>
        `;

    }).join("")
    : `
        <div class="empty-state-div">
            <div class="icon">
                <img
                    src="${websiteUrl}/all-images/images/no-record.png"
                    alt="Warning" />
            </div>
            <p>No assigned subjects found.</p>
        </div>
    `;
    $("#fetchAssignedSubjectContent").html(content);
}



//// Fetch All Video Topics Data ////
function _fetchVideoTopicsData() {
    try {
        // Dummy response for now
        const response = {
            data: [
                {
                    tutorialId: "TUTORIAL001",
                    tutorialTitle: "Introduction to Computer Studies",
                    tutorialDescription: "Learn the basics of computer studies, including the meaning of computers, characteristics of computers, and their importance in everyday life.",
                    tutorialPicture: "computer-introduction.jpg",
                    tutorialDuration: "00:07:09",
                    statusData: {
						statusId: 1,
						statusName: "ACTIVE"
					},
                    cbtCount: 2
                },
                {
                    tutorialId: "TUTORIAL002",
                    tutorialTitle: "Parts of a Computer",
                    tutorialDescription: "Learn about the major components of a computer system, including input devices, output devices, processing devices, and storage devices.",
                    tutorialPicture: "computer-parts.jpg",
                    tutorialDuration: "00:07:09",
                    statusData: {
						statusId: 1,
						statusName: "ACTIVE"
					},
                    cbtCount: 1
                },
                {
                    tutorialId: "TUTORIAL003",
                    tutorialTitle: "Introduction to Microsoft Word",
                    tutorialDescription: "Understand the Microsoft Word interface and learn how to create, edit, format, and save documents.",
                    tutorialPicture: "microsoft-word.jpg",
                    tutorialDuration: "00:07:09",
                    statusData: {
						statusId: 1,
						statusName: "ACTIVE"
					},
                    cbtCount: 0
                },
                {
                    tutorialId: "TUTORIAL004",
                    tutorialTitle: "Computer Safety and Maintenance",
                    tutorialDescription: "Learn how to properly handle, maintain, and protect computer systems from damage.",
                    tutorialPicture: "computer-safety.jpg",
                    tutorialDuration: "00:07:09",
                    statusData: {
						statusId: 1,
						statusName: "ACTIVE"
					},
                    cbtCount: 3
                }
            ]
        };

        _initFetchVideoTopicsData(response);

        sessionStorage.setItem(
            "getVideoTopicsResultData",
            JSON.stringify(response)
        );

        /*
        // Actual endpoint when backend is ready
        _callFetchEndPoints({
            url: `admin/online-class/fetch-video-topics`,
            accessKey: true,
        })
        .then((response) => {
            _initFetchVideoTopicsData(response);

            sessionStorage.setItem(
                "getVideoTopicsResultData",
                JSON.stringify(response)
            );
        })
        .catch((error) => {
            _staffValidationCheck(error.response);
            console.error("Error:", error);

            if (error.status == 0) {
                _showEmptyState({
                    container: "fetchAssignedSubjectContent",
                    message: "Check your internet connection and try again",
                });

                _callAjaxError(
                    () => _fetchVideoTopicsData(),
                    error.message
                );
            } else {
                _showEmptyState({
                    container: "fetchAssignedSubjectContent",
                    message: error.message,
                });
            }
        });
        */

    } catch (error) {
        console.error("Error:", error);
        _callCatchError(() => _fetchVideoTopicsData());
    }
}


/// Render All Video Topics Data ///
function _initFetchVideoTopicsData(response) {
    const data = response?.data || [];
    const content = data.length > 0 ? data.map((tutorial, index) => {

        return `
            <div class="topics-wrapper">
                <div class="topics-container">

                    <div class="image-div">
                        <img src="${tutorialPixPath}${tutorial.tutorialPicture}?t=${Date.now()}" 
                            alt="${tutorial.tutorialTitle}" />
                    </div>

                    <div class="content-div">
                        <div class="top-content">
                            <h4>${tutorial.tutorialTitle}</h4>
                            ${tutorial.tutorialDescription || ''}
                        </div>

                        <div class="bottom-content">
                            <div class="left-div">
                                <div>
                                    Status:
                                    <span class="status-div ${tutorial?.statusData?.statusName}">
                                        ${tutorial?.statusData?.statusName}
                                    </span>
                                </div>

                                <div>
                                    Duration:
                                    <span class="duration">
                                        <strong>${tutorial.tutorialDuration}</strong>
                                    </span>
                                </div>
                            </div>

                            <div class="btn-div">
                                <button class="btn edit" title="EDIT VIDEO"
                                    onclick="sessionStorage.removeItem('useEachTutorialSession'); _fetchEachTutorial('${tutorial.tutorialId}')">
                                    <i class="bi-pencil-square"></i> EDIT
                                </button>

                                <button class="btn" title=" MANAGE CBT"
                                    onclick="">
                                    <span class="count">${tutorial.cbtCount || 0}</span> MANAGE CBT
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        `;

    }).join("") : `
        <div class="site-false-notification-div no-record animated zoomIn">
            <div class="icon"><i class="bi bi-camera-video"></i></div>
            <div class="text">
                <h2>No Video Topics Found!</h2>
                <p>There are currently no video topics available for this subject.</p>
            </div>
        </div>
    `;

    $("#fetchTopicsVideoContent").html(content);
}



/// Fetch Each CBT Page Details ////
function _fetchEachCbtPageDetails(cbtId, departmentId, classId, subjectId) {
	$("#get-form-more-div")
		.css({
			'display': 'flex',
			'justify-content': 'center',
			'align-items': 'center'
		})
		.fadeIn(500);
	try {
		_callFetchEndPoints({
			url: `cbt/admin/set-exam/fetch-subject-exam-details?cbtId=${cbtId}&departmentId=${departmentId}&classId=${classId}&subjectId=${subjectId}`,
			accessKey: true,
		})
		.then((response) => {
			sessionStorage.setItem(
				"useEachCbtPageDetailsSession",
				JSON.stringify(response?.data)
			);

			_getForm({
				page: 'cbtPageDetails',
				url: cbtAdminMiddleWareUrl
			});
		})	
		.catch((error) => {
			_staffValidationCheck(error.response);
			_alertClose();
			console.error("Error:", error);
			if (error.status==0) {
				_callAjaxError(
					() => _fetchEachCbtPageDetails(cbtId, departmentId, classId, subjectId),
					error.message
				); // retry if needed
				_alertClose();
			} else {
				_showCustomConfirm({
					title: "Unable to fetch details!",
					message: error.message,
					alertType: "error",
					trueActionBtnText: "OK",
					closeOnOverlayClick: true,
				});
				_alertClose();
			}
		});
	} catch (error) {
		_alertClose();
		console.error("Error:", error);
		_callCatchError(() => _fetchEachCbtPageDetails(cbtId, departmentId, classId, subjectId));
	}
}


