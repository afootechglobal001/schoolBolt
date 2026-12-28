<?php if ($page == 'setupClassPage') { ?>
    <div class="page-title-div" data-aos="fade-in" data-aos-duration="1500">
        <div class="title-div">
            <div>
                <div class="icon-div">
                    <i class="bi bi-camera-video-fill"></i>
                </div>
            </div>

            <div class="text-div">
                <h3>Setup Class</h3>
                <p>Create and manage online classes by uploading lesson videos, learning materials, and student assessments.</p>
            </div>
        </div>

        <div class="btn-div">
            <div class="search-div">
                <input type="text"
                    onkeyup="_filtersCbtExam(this.value);"
                    placeholder="Search Here...">
                <i class="bi bi-search"></i>
            </div>
        </div>
    </div>

    <div class="main-content-div" data-aos="fade-in" data-aos-duration="1500">
        <div class="tables-content-div">
            <div class="content-title">
                <div class="title">
                    <i class="bi bi-file-earmark-plus-fill"></i>
                    <p>Setup Class</p>
                </div>
            </div>

            <div class="inner-table-content">
                <div class="toggle-wrapper" id="fetchAssignedSubjectContent">
                    <script>
                        _fetchAssignedSubjectWeeksData();
                    </script>

                    <div class="content-loading-div">
                        <img src="<?php echo $websiteUrl ?>/all-images/images/spinner.gif" alt="Loading" />
                    </div>
                </div>
            </div>
        </div>
    </div>
<?php } ?>