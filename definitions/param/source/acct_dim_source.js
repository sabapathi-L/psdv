const job = {
    job_code: "job_dataverse_erp_finance_peoplesoft_acct_dim",
    job_desc: "Loads ps data into dataverse",
    lbl_subject_area: "gl",
    lbl_source: "ps"
}


const source = {

    src_dataset: "B5_PSDV_SOURCE",
    src_table_name: "ps_gl_account_tbl",
    src_cd_list : ["PSFTONE"],
    domain_code: "'NTRL_ACCT'",

    dk: [
        "'PSFTONE'",
        "'NTRL_ACCT'",
        "account",
        "setid",
        "effdt",
        "CURRENT_TIMESTAMP()"
    ],

    bk: [
        "'PSFTONE'",
        "'NTRL_ACCT'",
        "account",
        "setid",
        "effdt"
    ],

    hashdiff: [
        "effdt",
        "account_type",
        "descr",
        "account",
        "setid",
        "descrshort",
        "descrlong"
    ],
    acct_num: ["'ASCENSION ACCOUNT'", "account"],
    src_acct_id: ["'ASCENSION ACCOUNT'", "account"],
    ntrl_acct_seg_cd_descr: ["account","descrshort","descrlong"]



};

module.exports = { source };

