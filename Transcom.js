document.querySelectorAll('.dropdown').forEach(function (dropdown) {
    var chevron = dropdown.querySelector('.chevron');
    chevron.addEventListener('click', function () {
        var isOpen = dropdown.classList.contains('open');
        document.querySelectorAll('.dropdown.open').forEach(function (other) {
            other.classList.remove('open');
        });
        if (!isOpen) {
            dropdown.classList.add('open');
        }
    });
});
